import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class RdapapiApi implements ICredentialType {
	name = 'rdapapiApi';

	displayName = 'RDAP API';

	icon: Icon = {
		light: 'file:../nodes/Rdapapi/rdapapi.svg',
		dark: 'file:../nodes/Rdapapi/rdapapi.dark.svg',
	};

	documentationUrl = 'https://github.com/rdapapi/n8n-nodes-rdapapi?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Create a key in your RDAP API dashboard at https://rdapapi.io/dashboard',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// Metadata endpoint: checks the key without spending quota.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://rdapapi.io/api/v1',
			url: '/tlds/com',
		},
	};
}
