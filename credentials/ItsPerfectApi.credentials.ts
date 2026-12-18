import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialDataDecryptedObject,
	ICredentialTestRequest,
	ICredentialType,
	IDataObject,
	IHttpRequestHelper,
	INodeProperties,
} from 'n8n-workflow';

export class ItsPerfectApi implements ICredentialType {
	name = 'itsPerfectApi';

	displayName = 'ItsPerfect API';

	icon: Icon = { light: 'file:../icons/itsperfect.svg', dark: 'file:../icons/itsperfect.dark.svg' };

	documentationUrl = 'https://itsperfect.stoplight.io/docs/itsperfect';

	properties: INodeProperties[] = [
		{
			displayName: 'Domain',
			name: 'domain',
			type: 'string',
			default: '',
			required: true,
			placeholder: 'yourcompany',
			description: 'The part before .itsperfect.it in your ItsPerfect URL',
		},
		{
			displayName: 'Username',
			name: 'username',
			type: 'string',
			default: '',
			required: true,
		},
		{
			displayName: 'Password',
			name: 'password',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
		},
		// Filled by preAuthentication. n8n stores it with the credential and calls
		// preAuthentication again when a request returns 401 (ItsPerfect tokens last 30 minutes).
		{
			displayName: 'Token',
			name: 'token',
			type: 'hidden',
			typeOptions: { expirable: true, password: true },
			default: '',
		},
	];

	async preAuthentication(this: IHttpRequestHelper, credentials: ICredentialDataDecryptedObject) {
		const domain = String(credentials.domain).trim();
		// The domain ends up in a URL that receives the password: allow a bare subdomain only.
		if (!/^[a-z0-9-]+$/i.test(domain)) {
			throw new Error('Domain must be the part before .itsperfect.it, e.g. "yourcompany"');
		}
		try {
			const { token } = (await this.helpers.httpRequest({
				method: 'POST',
				url: `https://${domain}.itsperfect.it/api/v3/authentication`,
				body: { username: credentials.username, password: credentials.password },
				json: true,
			})) as IDataObject;
			return { token };
		} catch (error) {
			// ItsPerfect explains a failed login in the body ({"error": "Invalid username / password"});
			// without this n8n only shows the status text "Unauthorized".
			const detail = (error as { response?: { data?: { error?: string } } }).response?.data?.error;
			if (detail) throw new Error(`ItsPerfect login failed: ${detail}`);
			throw error;
		}
	}

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.token}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '=https://{{$credentials.domain}}.itsperfect.it/api/v3',
			url: '/warehouses',
			qs: { limit: 1 },
		},
	};
}
