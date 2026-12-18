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

// Generated from the ItsPerfect Platform API v3 OpenAPI file (Stoplight branch 2023-12):
// every top-level list endpoint (GET). Regenerate when the API changes.
export const resources: Resource[] = [
	{
		name: 'Agent',
		value: 'agent',
		path: '/agents',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Barcode',
		value: 'barcode',
		path: '/barcodes',
		includes: [],
		filters: [],
	},
	{
		name: 'Box',
		value: 'box',
		path: '/boxes',
		includes: ['lines'],
		filters: [
			'active',
			'delivery_note_id',
			'purchase_order_id',
			'receipt_note_id',
			'sales_order_id',
			'tranist_order_id',
		],
	},
	{
		name: 'Brand',
		value: 'brand',
		path: '/brands',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Collection',
		value: 'collection',
		path: '/collections',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Color',
		value: 'color',
		path: '/colors',
		includes: [],
		filters: ['color_number'],
	},
	{
		name: 'Country',
		value: 'country',
		path: '/countries',
		includes: [],
		filters: ['iso2', 'iso3'],
	},
	{
		name: 'Currency',
		value: 'currency',
		path: '/currencies',
		includes: [],
		filters: ['currency', 'iso'],
	},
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
		name: 'Customer Group',
		value: 'customerGroup',
		path: '/customer_groups',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Customer Price Group',
		value: 'customerPriceGroup',
		path: '/customers_price_groups',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Customer Status',
		value: 'customerStatus',
		path: '/customer_statuses',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Demand Order',
		value: 'demandOrder',
		path: '/demand_orders',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: ['status', 'type'],
	},
	{
		name: 'Fit',
		value: 'fit',
		path: '/fits',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Gift Card',
		value: 'giftCard',
		path: '/giftcards',
		changedField: 'last_update_timestamp',
		includes: [],
		filters: ['code', 'status', 'type'],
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
		name: 'Item Group',
		value: 'itemGroup',
		path: '/item_groups',
		includes: ['sub_item_groups'],
		filters: ['active'],
	},
	{
		name: 'Item Price Group',
		value: 'itemPriceGroup',
		path: '/items_price_groups',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Journal',
		value: 'journal',
		path: '/journals',
		includes: ['lines'],
		filters: ['date', 'financial_connector_status', 'insert_timestamp', 'journal', 'subsidiary_id'],
	},
	{
		name: 'Payment Method',
		value: 'paymentMethod',
		path: '/payment_methods',
		includes: [],
		filters: ['active'],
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
		name: 'Quality',
		value: 'quality',
		path: '/qualities',
		includes: ['composition'],
		filters: ['active'],
	},
	{
		name: 'Reason',
		value: 'reason',
		path: '/reasons',
		includes: [],
		filters: ['active'],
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
		name: 'Sales Return Pre-Announcement',
		value: 'salesReturnPreAnnouncement',
		path: '/sales_return_pre_announcements',
		includes: ['lines'],
		filters: [],
	},
	{
		name: 'Season',
		value: 'season',
		path: '/seasons',
		includes: [],
		filters: ['active', 'type', 'year'],
	},
	{
		name: 'Size Group',
		value: 'sizeGroup',
		path: '/size_groups',
		includes: ['sizes'],
		filters: ['active'],
	},
	{
		name: 'Statistics Group',
		value: 'statisticsGroup',
		path: '/statistics_groups',
		includes: [],
		filters: ['active', 'type'],
	},
	{
		name: 'Stock',
		value: 'stock',
		path: '/stock',
		changedField: 'availability_timestamp',
		includes: [],
		filters: ['available_stock', 'barcode', 'economical_stock', 'physical_stock', 'warehouse_id'],
	},
	{
		name: 'Store',
		value: 'store',
		path: '/stores',
		includes: [],
		filters: ['active', 'type'],
	},
	{
		name: 'Subsidiary',
		value: 'subsidiary',
		path: '/subsidiaries',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Target Group',
		value: 'targetGroup',
		path: '/target_groups',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Theme',
		value: 'theme',
		path: '/themes',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Transfer Order',
		value: 'transferOrder',
		path: '/transit_orders',
		changedField: 'last_update_timestamp',
		includes: ['lines'],
		filters: ['status'],
	},
	{
		name: 'Unit Cost',
		value: 'unitCost',
		path: '/unit_costs',
		includes: [],
		filters: [],
	},
	{
		name: 'VMI Order',
		value: 'vmiOrder',
		path: '/vmi_orders',
		includes: [],
		filters: ['address_id', 'consignment', 'customer_id', 'date', 'insert_timestamp'],
	},
	{
		name: 'VMI Stock',
		value: 'vmiStock',
		path: '/vmi_stock',
		changedField: 'last_update_timestamp',
		includes: [],
		filters: ['address_id', 'consignment', 'customer_id', 'stock'],
	},
	{
		name: 'Vendor',
		value: 'vendor',
		path: '/vendors',
		includes: [],
		filters: ['active', 'type'],
	},
	{
		name: 'Warehouse',
		value: 'warehouse',
		path: '/warehouses',
		includes: [],
		filters: ['active'],
	},
	{
		name: 'Webshop',
		value: 'webshop',
		path: '/webshops',
		includes: [],
		filters: ['active', 'type'],
	},
	{
		name: 'Webshop Refund',
		value: 'webshopRefund',
		path: '/webshop_refunds',
		includes: ['lines'],
		filters: ['status', 'webshop_id'],
	},
	{
		name: 'Webshop Shopping Bag',
		value: 'webshopShoppingBag',
		path: '/webshop_shoppingbag',
		includes: ['lines'],
		filters: [
			'agent_user_account',
			'customer',
			'customer_user_account',
			'date',
			'last_login_date',
			'order_quotation',
			'season',
			'webshop',
		],
	},
];

const asOptions = (values: string[]): INodePropertyOptions[] =>
	values.map((v) => ({ name: v, value: v }));

// "VMI Order" -> "VMI order": lower-cases words but keeps acronyms.
const sentenceCase = (name: string) => name.replace(/\b[A-Z][a-z]+/g, (w) => w.toLowerCase());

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
		// Three endpoints document no filters; an empty field picker would only confuse.
		...(r.filters.length ? [filtersProperty(r, show)] : []),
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

function filtersProperty(r: Resource, show: INodeProperties['displayOptions']): INodeProperties {
	return {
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
	};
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
					action: `Get many ${sentenceCase(r.name)} records`,
					description: `Get many ${sentenceCase(r.name)} records`,
					routing: { request: { method: 'GET', url: r.path } },
				},
			],
			default: 'getAll',
		},
		...getManyProperties(r),
	]),
];
