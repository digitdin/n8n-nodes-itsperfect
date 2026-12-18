import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { resourceProperties } from './resources';

export class ItsPerfect implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ItsPerfect',
		name: 'itsPerfect',
		icon: {
			light: 'file:../../icons/itsperfect.svg',
			dark: 'file:../../icons/itsperfect.dark.svg',
		},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Read data from the ItsPerfect fashion ERP (Platform API v3)',
		defaults: {
			name: 'ItsPerfect',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'itsPerfectApi', required: true }],
		requestDefaults: {
			baseURL: '=https://{{$credentials.domain}}.itsperfect.it/api/v3',
			headers: {
				Accept: 'application/json',
			},
		},
		properties: resourceProperties,
	};
}
