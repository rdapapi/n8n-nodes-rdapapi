import {
	NodeApiError,
	type IExecuteSingleFunctions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
	type INodeProperties,
	type JsonObject,
} from 'n8n-workflow';

const showOnlyForDomainLookup = {
	operation: ['lookup'],
	resource: ['domain'],
};

// A 404 is an answer (unregistered, reserved, unsupported TLD), so it becomes an item a workflow can branch on.
export async function keepNotFoundAsData(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) {
		return items;
	}

	if (response.statusCode === 404) {
		const domain = this.getNodeParameter('domain') as string;

		return items.map((item) => ({ ...item, json: { domain, ...item.json } }));
	}

	const body = (response.body ?? {}) as JsonObject;

	throw new NodeApiError(this.getNode(), body, {
		httpCode: String(response.statusCode),
		message: typeof body.message === 'string' ? body.message : undefined,
	});
}

export const domainLookupDescription: INodeProperties[] = [
	{
		displayName: 'Domain',
		name: 'domain',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'example.com',
		displayOptions: { show: showOnlyForDomainLookup },
		description:
			'The domain to look up. A subdomain returns not_registrable, naming its registered domain.',
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showOnlyForDomainLookup },
		options: [
			{
				displayName: 'Registrar Contacts',
				name: 'follow',
				type: 'boolean',
				default: false,
				description:
					'Whether to also fetch contacts from the registrar. Needed for .com and .net, whose registries publish none. Slower when uncached.',
				routing: {
					send: {
						type: 'query',
						property: 'follow',
					},
				},
			},
			{
				displayName: 'WHOIS Fallback',
				name: 'whois',
				type: 'boolean',
				default: true,
				description:
					'Whether to read the registry WHOIS for a TLD with no RDAP server. Off, such a TLD returns not_supported.',
				routing: {
					send: {
						type: 'query',
						property: 'whois',
					},
				},
			},
		],
	},
];
