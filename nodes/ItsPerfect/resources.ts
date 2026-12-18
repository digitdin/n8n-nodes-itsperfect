import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	INodeProperties,
	INodePropertyOptions,
} from 'n8n-workflow';
import { fields } from './fields';

type Resource = {
	name: string;
	value: string;
	path: string;
	/** Query field holding the change timestamp, if the endpoint has one. */
	changedField?: string;
	includes: string[];
	/** Equality filters the endpoint documents. ItsPerfect ignores unknown ones silently. */
	filters: string[];
};

// Taken from the ItsPerfect Platform API v3 OpenAPI file (list endpoints, GET).
export const resources: Resource[] = [
	{
		name: 'Customer',
		value: 'customer',
		path: '/customers',
		changedField: 'last_update_timestamp',
		includes: ['addresses', 'brands'],
		filters: [
			'active',
			'debtor_number',
			'edi',
			'iln_incoming',
			'iln_outgoing',
			'type',
			'vat_number',
			'vmi',
		],
	},
	{
		name: 'Item',
		value: 'item',
		path: '/items',
		changedField: 'last_update_timestamp',
		includes: ['barcodes', 'colors', 'pim', 'prices', 'store_views', 'unit_costs', 'webshops'],
		filters: ['item_number', 'season', 'status', 'type'],
	},
	{
		name: 'Pick',
		value: 'pick',
		path: '/picks',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: [
			'authorized',
			'date',
			'logistic_connector_status',
			'on_hold',
			'order_type',
			'printed',
			'reference',
			'status',
			'warehouse_id',
			'webshop_connector_status',
		],
	},
	{
		name: 'Purchase Order',
		value: 'purchaseOrder',
		path: '/purchase_orders',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: ['authorized', 'confirmed_by_vendor', 'status', 'type', 'vendor_id'],
	},
	{
		name: 'Put',
		value: 'put',
		path: '/puts',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: [
			'authorized',
			'date',
			'logistic_connector_status',
			'onhold',
			'order_type',
			'printed',
			'reference',
			'status',
			'warehouse_id',
		],
	},
	{
		name: 'Sales Invoice',
		value: 'salesInvoice',
		path: '/sales_invoices',
		changedField: 'last_update_timestamp',
		includes: ['lines', 'payments'],
		filters: ['customer_id', 'date', 'financial_connector_status', 'posted', 'status'],
	},
	{
		name: 'Sales Order',
		value: 'salesOrder',
		path: '/sales_orders',
		changedField: 'last_update_timestamp',
		includes: ['lines', 'payments'],
		filters: ['authorized', 'date', 'reference', 'status', 'type', 'webshop_connector_status'],
	},
	{
		name: 'Sales Return Order',
		value: 'salesReturnOrder',
		path: '/sales_return_orders',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: ['customer_id', 'date', 'status'],
	},
	{
		name: 'Stock',
		value: 'stock',
		path: '/stock',
		changedField: 'availability_timestamp',
		includes: [],
		filters: ['available_stock', 'barcode', 'economical_stock', 'physical_stock', 'warehouse_id'],
	},
	{ name: 'Warehouse', value: 'warehouse', path: '/warehouses', includes: [], filters: ['active'] },
];

const asOptions = (values: string[]): INodePropertyOptions[] =>
	values.map((v) => ({ name: v, value: v }));

async function sendFilters(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const filters = this.getNodeParameter('filters.filter', []) as Array<{
		field: string;
		value: string;
	}>;
	requestOptions.qs = {
		...requestOptions.qs,
		...Object.fromEntries(filters.map((f) => [f.field, f.value])),
	};
	return requestOptions;
}

function getManyProperties(r: Resource): INodeProperties[] {
	const show = { show: { resource: [r.value], operation: ['getAll'] } };
	const options: INodeProperties[] = [
		{
			displayName: 'Fields',
			name: 'fields',
			type: 'multiOptions',
			options: asOptions(fields[r.path]),
			default: [],
			description: 'Top-level fields to return. Leave empty for all fields.',
			routing: { send: { type: 'query', property: 'fields', value: '={{ $value.join(",") }}' } },
		},
	];
	if (r.changedField) {
		options.push({
			displayName: 'Changed After',
			name: 'changedAfter',
			type: 'dateTime',
			default: '',
			description: `Only records whose ${r.changedField} is later than this time`,
			routing: {
				send: {
					type: 'query',
					// The API reads "field>value" as a greater-than filter.
					property: `${r.changedField}>`,
					// ponytail: ItsPerfect timestamps are Amsterdam local time (verified on one tenant);
					// make the zone a credential field if another tenant differs.
					value:
						'={{ DateTime.fromISO(String($value)).setZone("Europe/Amsterdam").toFormat("yyyy-MM-dd HH:mm:ss") }}',
				},
			},
		});
	}
	if (r.includes.length) {
		options.push({
			displayName: 'Include',
			name: 'includes',
			type: 'multiOptions',
			options: asOptions(r.includes),
			default: [],
			description: 'Related data to embed in each record',
			routing: { send: { type: 'query', property: 'includes', value: '={{ $value.join(",") }}' } },
		});
	}

	return [
		{
			displayName: 'Return All',
			name: 'returnAll',
			type: 'boolean',
			displayOptions: show,
			default: false,
			description: 'Whether to return all results or only up to a given limit',
			routing: {
				send: {
					paginate: '={{ $value }}',
					type: 'query',
					property: 'limit',
					// 250 is the API maximum per page.
					value: '={{ $value ? 250 : $parameter.limit }}',
				},
				operations: {
					pagination: {
						type: 'generic',
						properties: {
							// Stops on the last page, and on an empty page in case the page count is off.
							continue:
								'={{ $response.body.length > 0 && Number($response.headers["x-pagination-current-page"]) < Number($response.headers["x-pagination-page-count"]) }}',
							request: {
								// n8n shallow-merges this into the request options, so `qs` replaces the
								// whole query: carry over limit and filters from $request, or they are lost.
								// Before the first request $response is empty, which gives page 1.
								// An expression that returns the whole object; the type only knows plain objects.
								qs: '={{ { ...$request.qs, page: Number($response.headers?.["x-pagination-current-page"] ?? 0) + 1 } }}' as unknown as IDataObject,
							},
						},
					},
				},
			},
		},
		{
			displayName: 'Limit',
			name: 'limit',
			type: 'number',
			displayOptions: { show: { ...show.show, returnAll: [false] } },
			typeOptions: { minValue: 1, maxValue: 250 },
			default: 50,
			description: 'Max number of results to return',
			routing: { output: { maxResults: '={{$value}}' } },
		},
		{
			displayName: 'Filters',
			name: 'filters',
			type: 'fixedCollection',
			typeOptions: { multipleValues: true },
			displayOptions: show,
			default: {},
			placeholder: 'Add Filter',
			description: 'Return only records where the field equals the value',
			routing: { send: { preSend: [sendFilters] } },
			options: [
				{
					displayName: 'Filter',
					name: 'filter',
					values: [
						{
							displayName: 'Field',
							name: 'field',
							type: 'options',
							options: asOptions(r.filters),
							default: '',
						},
						{
							displayName: 'Value',
							name: 'value',
							type: 'string',
							default: '',
						},
					],
				},
			],
		},
		{
			displayName: 'Options',
			name: 'options',
			type: 'collection',
			placeholder: 'Add Option',
			displayOptions: show,
			default: {},
			options,
		},
	];
}

export const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: resources.map(({ name, value }) => ({ name, value })),
		default: 'salesOrder',
	},
	...resources.flatMap((r): INodeProperties[] => [
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show: { resource: [r.value] } },
			options: [
				{
					name: 'Get Many',
					value: 'getAll',
					action: `Get many ${r.name.toLowerCase()} records`,
					description: `Get many ${r.name.toLowerCase()} records`,
					routing: { request: { method: 'GET', url: r.path } },
				},
			],
			default: 'getAll',
		},
		...getManyProperties(r),
	]),
];
