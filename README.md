# n8n-nodes-itsperfect

This is an n8n community node. It lets you read data from [ItsPerfect](https://www.itsperfect.io/), the ERP for fashion brands, in your n8n workflows. It uses the ItsPerfect Platform API v3.

This node is not affiliated with or endorsed by ItsPerfect.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

The node covers all 46 list endpoints of the API. Every resource supports **Get Many**:

| Resource | Endpoint | Include | Changed After filters on |
|---|---|---|---|
| Agent | `/agents` | – | – |
| Barcode | `/barcodes` | – | – |
| Box | `/boxes` | lines | – |
| Brand | `/brands` | – | – |
| Collection | `/collections` | – | – |
| Color | `/colors` | – | – |
| Country | `/countries` | – | – |
| Currency | `/currencies` | – | – |
| Customer | `/customers` | addresses, brands | `last_update_timestamp` |
| Customer Group | `/customer_groups` | – | – |
| Customer Price Group | `/customers_price_groups` | – | – |
| Customer Status | `/customer_statuses` | – | – |
| Demand Order | `/demand_orders` | lines | `last_update_timestamp` |
| Fit | `/fits` | – | – |
| Gift Card | `/giftcards` | – | `last_update_timestamp` |
| Item | `/items` | barcodes, colors, pim, prices, store_views, unit_costs, webshops | `last_update_timestamp` |
| Item Group | `/item_groups` | sub_item_groups | – |
| Item Price Group | `/items_price_groups` | – | – |
| Journal | `/journals` | lines | – |
| Payment Method | `/payment_methods` | – | – |
| Pick | `/picks` | lines | `last_update_timestamp` |
| Purchase Order | `/purchase_orders` | lines | `last_update_timestamp` |
| Put | `/puts` | lines | `last_update_timestamp` |
| Quality | `/qualities` | composition | – |
| Reason | `/reasons` | – | – |
| Sales Invoice | `/sales_invoices` | lines, payments | `last_update_timestamp` |
| Sales Order | `/sales_orders` | lines, payments | `last_update_timestamp` |
| Sales Return Order | `/sales_return_orders` | lines | `last_update_timestamp` |
| Sales Return Pre-Announcement | `/sales_return_pre_announcements` | lines | – |
| Season | `/seasons` | – | – |
| Size Group | `/size_groups` | sizes | – |
| Statistics Group | `/statistics_groups` | – | – |
| Stock | `/stock` | – | `availability_timestamp` |
| Store | `/stores` | – | – |
| Subsidiary | `/subsidiaries` | – | – |
| Target Group | `/target_groups` | – | – |
| Theme | `/themes` | – | – |
| Transfer Order | `/transit_orders` | lines | `last_update_timestamp` |
| Unit Cost | `/unit_costs` | – | – |
| VMI Order | `/vmi_orders` | – | – |
| VMI Stock | `/vmi_stock` | – | `last_update_timestamp` |
| Vendor | `/vendors` | – | – |
| Warehouse | `/warehouses` | – | – |
| Webshop | `/webshops` | – | – |
| Webshop Refund | `/webshop_refunds` | lines | – |
| Webshop Shopping Bag | `/webshop_shoppingbag` | lines | – |

Options on every Get Many:

- **Return All** pages through the whole result set, 250 records per request (the API maximum).
- **Filters** match a field exactly, for example `warehouse_id` = `1`. You can only pick the fields the endpoint documents. ItsPerfect ignores unknown query parameters without an error, so a free-text field name with a typo would quietly return every record.
- **Changed After** returns only records changed after a point in time. ItsPerfect stores these timestamps in Amsterdam local time, and the node converts your value for you.
- **Include** embeds related data, for example order lines.
- **Fields** limits the response to the top-level fields you pick. The list for each resource comes from the API documentation. Data you add with **Include** is still returned in full, so selecting `id` with the `lines` include gives you the order IDs and their lines.

## Credentials

You need an ItsPerfect API user. Ask your ItsPerfect administrator for one.

1. In n8n, create an **ItsPerfect API** credential.
2. **Domain**: the part before `.itsperfect.it` in your ItsPerfect URL. For `https://yourcompany.itsperfect.it`, enter `yourcompany`.
3. Enter the API user's **Username** and **Password**.

The credential logs in at `POST /api/v3/authentication` and stores the bearer token it gets back. ItsPerfect tokens expire after 30 minutes. When a request returns 401, n8n logs in again and resends the request. So a workflow doesn't spend a request on logging in each time it runs.

Because of this, a changed username or password only takes effect once the stored token has expired, which takes at most 30 minutes. To cut off access straight away, disable the API user in ItsPerfect.

## Compatibility

Developed and tested with n8n 2.50.

## Usage

**Example: orders changed since yesterday, with their lines.** Resource **Sales Order**, operation **Get Many**, turn on **Return All**. Under **Options**, set **Changed After** to `{{ $now.minus({ days: 1 }).toISO() }}` and **Include** to `lines`. You get one item per order, with its lines in a `lines` array.

**Example: stock of one warehouse.** Resource **Stock**, turn on **Return All**, and add the filter `warehouse_id` with your warehouse ID. Use **Warehouse** first to look up the IDs.

**Rate limit.** ItsPerfect uses a leaky bucket. Each request adds a marble, and a full bucket answers with `429 Too Many Requests`. The `X-Bucket-Size` response header gives the bucket size. The ItsPerfect documentation says one marble drains every 4 seconds, but bucket size and drain rate can differ per API user. A full **Return All** on a large resource can fill the bucket. Turn on **Retry On Fail** in the node settings so that a 429 is retried.

**Incremental sync.** To fetch only what changed, set **Changed After** to the time of your last successful run, and store that time only after the run has finished.

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
* [ItsPerfect API documentation](https://itsperfect.stoplight.io/docs/itsperfect)
