import { PackageDocData } from '../../../../types/packageDocs';

export const crmPackageData: PackageDocData = {
	category: 'Commerce & Growth',
	description:
		'A unified CRM contract (CRMAdapter) plus vendor adapters for the major CRMs, so the rest of your app only ever sees generic CRMContact, CRMLead, and CRMDeal types. OAuth2 flows ride on @absolutejs/auth and citra, token and sync-queue storage are bring-your-own interfaces with in-memory, Redis, SQLite, and Postgres implementations shipped, and a voice bridge connects @absolutejs/voice agents for lead capture and disposition logging.',
	features: [
		{
			description:
				'Generic CRMContact, CRMLead, and CRMDeal types are what your framework sees; vendor-specific shapes are confined to a single adapter file per vendor.',
			title: 'Unified CRM contract'
		},
		{
			description:
				'Adapter factories ship for HubSpot, Salesforce, Pipedrive, Zoho, Attio, Close, monday, and GoHighLevel, all exported from the package root.',
			title: 'Vendor adapter factories'
		},
		{
			description:
				'OAuth2 flows ride on @absolutejs/auth and citra; CRMTokenStore is the source of truth for tokens, refresh tokens, instance URLs, and region context. Given refreshOAuth, the runtime refreshes a token before it expires, and when a CRM refuses one early it refreshes and makes the call once more.',
			title: 'Auth-integrated tokens'
		},
		{
			description:
				'Every token store holds a refresh lock, so only one process refreshes a connection at a time. CRMs that void the old refresh token on each refresh never leave a process holding a voided one, and nobody has to reconnect.',
			title: 'One refresh across processes'
		},
		{
			description:
				'CRMTokenStore, CRMLocalEntityStore, and CRMSyncQueue are interfaces with shipped in-memory, Redis, SQLite, and Neon/Postgres implementations.',
			title: 'Bring-your-own store'
		},
		{
			description:
				'Outbound mutations and inbound webhook intake flow through the same sync queue, with a reconciler and pluggable conflict resolvers (last-write-wins, remote-wins).',
			title: 'Bidirectional sync plumbing'
		},
		{
			description:
				'createVoiceCRMBridge and createVoiceLeadCapturePathway connect @absolutejs/voice agents to the CRM runtime for lead capture and disposition logging.',
			title: 'Voice CRM bridge'
		},
		{
			description:
				'@absolutejs/crm/health gives @absolutejs/health five described checks: CRM APIs, outbound sync, inbound webhooks and reconciliation, connections, and storage. Given the sync queue, they also show changes given up on after every retry and changes nobody is draining.',
			title: 'Health checks'
		}
	],
	installCommand: 'bun add @absolutejs/crm',
	links: [
		{
			href: 'https://www.npmjs.com/package/@absolutejs/crm',
			label: 'npm'
		},
		{
			href: 'https://github.com/absolutejs/crm',
			label: 'GitHub'
		}
	],
	name: 'CRM',
	notes: [
		{
			body: 'The API surface is in flux. The project is targeting 0.1.0 once all vendor adapters and bidirectional sync ship; v1 ships push-at-call-end plus on-demand pull, and v2 activates full sync via config.',
			title: 'Alpha status',
			variant: 'warning'
		}
	],
	npmName: '@absolutejs/crm',
	samples: [
		{
			code: `import {
	createCRMRefreshOAuth,
	createCRMRuntime,
	createHubSpotCRMAdapter,
	createInMemoryCRMSyncQueue,
	createInMemoryCRMTokenStore
} from '@absolutejs/crm';

const runtime = createCRMRuntime({
	adapters: { hubspot: createHubSpotCRMAdapter },
	// hubspotOAuth: your citra OAuth2 client for HubSpot.
	refreshOAuth: createCRMRefreshOAuth({
		vendors: { hubspot: { client: hubspotOAuth } }
	}),
	syncQueue: createInMemoryCRMSyncQueue(),
	tokenStore: createInMemoryCRMTokenStore()
});

// The runtime resolves the person's token from the store and hands it to
// the vendor adapter. A token near expiry is refreshed first; one the CRM
// refuses early is refreshed and the call made once more.`,
			description:
				'Wire a runtime from a token store, a sync queue, and the vendor adapter factories you need — swap the in-memory stores for the Redis, SQLite, or Postgres implementations in production.',
			heading: 'Quick Start',
			language: 'typescript'
		},
		{
			code: `import { createHealthChecker } from '@absolutejs/health';
import { createCRMHealthChecks } from '@absolutejs/crm/health';

const checker = createHealthChecker({
	// Pass the sync queue to also see dead letters and a stalled worker.
	checks: createCRMHealthChecks({ queue: { syncQueue } })
});`,
			description:
				"The runtime, the outbound worker, the reconciler and the webhook receiver record what they do, so there is nothing else to wire. A person's refused token warns rather than fails, since it is one connection; the CRM refusing the app's own client ID and secret fails at once. No message holds a contact, deal, person or token.",
			heading: 'Health Checks',
			language: 'typescript'
		}
	],
	status: 'alpha',
	tagline:
		'Multi-vendor CRM adapter framework with one type-safe contract across HubSpot, Salesforce, Pipedrive, and more.',
	version: '0.0.10-alpha.17'
};
