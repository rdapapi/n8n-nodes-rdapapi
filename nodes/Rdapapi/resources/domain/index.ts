import type { INodeProperties } from 'n8n-workflow';
import { domainLookupDescription, keepNotFoundAsData } from './lookup';

export const domainDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['domain'],
			},
		},
		options: [
			{
				name: 'Look Up',
				value: 'lookup',
				action: 'Look up a domain',
				description: 'Get the registration data of a domain',
				routing: {
					request: {
						method: 'GET',
						url: '=/domain/{{ toPathSegment($parameter.domain) }}',
						ignoreHttpStatusErrors: true,
					},
					output: {
						postReceive: [keepNotFoundAsData],
					},
				},
			},
		],
		default: 'lookup',
	},
	...domainLookupDescription,
];
