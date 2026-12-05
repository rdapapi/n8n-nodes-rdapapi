import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { domainDescription } from './resources/domain';

export class Rdapapi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'RDAP API',
		name: 'rdapapi',
		icon: { light: 'file:rdapapi.svg', dark: 'file:rdapapi.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Look up domain registration data: registrar, dates, status, nameservers and contacts',
		defaults: {
			name: 'RDAP API',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'rdapapiApi', required: true }],
		requestDefaults: {
			baseURL: 'https://rdapapi.io/api/v1',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Domain',
						value: 'domain',
					},
				],
				default: 'domain',
			},
			...domainDescription,
		],
	};
}
