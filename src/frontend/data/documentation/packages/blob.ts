import { PackageDocData } from '../../../../types/packageDocs';

export const blobPackageData: PackageDocData = {
	adapterGroups: [
		{
			description:
				'Four store adapters share BlobStore. Inspection works alongside any of them.',
			heading: 'Adapters',
			items: [
				{
					description:
						'Filesystem storage for dev, tests, and single-host deployments. Atomic writes via temp file + rename; metadata stored alongside each key.',
					name: '@absolutejs/blob/local'
				},
				{
					description:
						'AWS S3, Cloudflare R2, Backblaze B2, MinIO, Wasabi, Tigris — any S3-compatible HTTP API via a narrow S3ClientLike shape.',
					name: '@absolutejs/blob/s3'
				},
				{
					description:
						'Official AWS SDK wiring with multipart streaming uploads that never materialize the entire body in control-plane memory.',
					name: '@absolutejs/blob/aws-s3'
				},
				{
					description:
						'UploadThing server SDK with stable application-owned custom ids and signed reads.',
					name: '@absolutejs/blob/uploadthing'
				},
				{
					description:
						'Provider-neutral stored-object inspection with bounded reads and a ClamAV clamd INSTREAM adapter.',
					name: '@absolutejs/blob/inspection'
				}
			]
		}
	],
	category: 'Data & Sync',
	description:
		'Object storage substrate for the AbsoluteJS PaaS: one BlobStore interface (put, get, getStream, head, delete, list, presign) with adapters for local disk and any S3-compatible service. The S3 adapter takes a narrow S3ClientLike shape instead of depending on the AWS SDK directly, so the SDK stays out of your dependency tree until you need it. Other AbsoluteJS packages ride this substrate for uploads, replay artifacts, and media storage.',
	features: [
		{
			description:
				'Local disk, custom S3 clients, AWS SDK and UploadThing share one API. Presigning depends on the adapter.',
			title: 'One BlobStore interface'
		},
		{
			description:
				'AWS S3, Cloudflare R2, Backblaze B2, MinIO, Wasabi, and Tigris all work through the same s3BlobStore adapter — only the endpoint changes.',
			title: 'S3-compatible adapter'
		},
		{
			description:
				'The adapter accepts a narrow S3ClientLike object, keeping @aws-sdk/client-s3 out of your dependency tree as a hard dependency.',
			title: 'No hard SDK dependency'
		},
		{
			description:
				'The AWS adapter builds time-limited URLs for direct browser upload (operation: put) or download (operation: get) without proxying bytes through your server.',
			title: 'Presigned URLs'
		},
		{
			description:
				'Every operation runs validateKey, rejecting leading slashes, NUL bytes, and . or .. path segments with BlobError(INVALID_KEY) — path traversal is closed at the substrate level.',
			title: 'Key validation built in'
		},
		{
			description:
				'getStream serves large blobs without loading them into memory, and list paginates with a cursor you pass back into the next call.',
			title: 'Streaming and pagination'
		},
		{
			description:
				'Keep customer-controlled uploads private until bounded inspection returns clean. The ClamAV adapter distinguishes clean, infected, and unavailable; scanner errors never become a clean verdict.',
			title: 'Quarantine and inspection'
		}
	],
	installCommand: 'bun add @absolutejs/blob',
	links: [
		{
			href: 'https://www.npmjs.com/package/@absolutejs/blob',
			label: 'npm'
		},
		{
			href: 'https://github.com/absolutejs/blob',
			label: 'GitHub'
		}
	],
	name: 'Blob',
	notes: [
		{
			body: '@absolutejs/blob is 0.x — the BlobStore interface is settling, and option shapes may still shift between minor versions.',
			title: 'Beta interface',
			variant: 'warning'
		},
		{
			body: 'The local adapter throws BlobError(UNSUPPORTED) for presign. If you need presigned URLs in development, run the S3 adapter against a local MinIO.',
			title: 'Presigned uploads require S3',
			variant: 'info'
		}
	],
	npmName: '@absolutejs/blob',
	samples: [
		{
			code: `import { localBlobStore } from '@absolutejs/blob/local';

const blobs = localBlobStore({ root: './var/blobs' });

await blobs.put('users/42/avatar.png', body, {
	contentType: 'image/png'
});

const bytes = await blobs.get('users/42/avatar.png'); // null if missing
const meta = await blobs.head('users/42/avatar.png');
await blobs.delete('users/42/avatar.png'); // idempotent`,
			description:
				'The local adapter stores files on disk — ideal for development, tests, and single-host deployments. get returns null for missing keys instead of throwing, and delete is idempotent.',
			heading: 'Quick Start',
			language: 'typescript'
		},
		{
			code: `import { S3Client } from '@aws-sdk/client-s3';
import { awsS3BlobStore } from '@absolutejs/blob/aws-s3';

const client = new S3Client({ region: 'us-east-1' });
const blobs = awsS3BlobStore({ bucket: 'my-bucket', client });

// Time-limited URL for direct browser upload
const url = await blobs.presign('uploads/file.pdf', {
	operation: 'put',
	ttlSeconds: 900
});`,
			description:
				'Install @aws-sdk/client-s3, @aws-sdk/lib-storage and @aws-sdk/s3-request-presigner for this factory. For a custom S3ClientLike use s3BlobStore from @absolutejs/blob/s3. Run absolute doctor --blob to check bucket and client arguments and the selected SDK dependencies.',
			heading: 'S3-Compatible Services',
			language: 'typescript'
		},
		{
			code: `import {
	createClamdBlobInspector,
	inspectStoredBlob
} from '@absolutejs/blob/inspection';

const inspector = createClamdBlobInspector({ host: 'clamav.internal' });
const result = await inspectStoredBlob(blobs, inspector, {
	filename: 'evidence.pdf',
	key: 'quarantine/case/evidence.pdf',
	maxBytes: 25 * 1024 * 1024
});

if (result.verdict === 'clean') await promoteUpload(result);`,
			description:
				'Inspect a quarantined object with strict byte bounds before promoting it into application-visible storage.',
			heading: 'Private Upload Inspection',
			language: 'typescript'
		}
	],
	status: 'beta',
	tagline:
		'One BlobStore interface over local disk and every S3-compatible service, without a hard AWS SDK dependency.',
	version: '0.1.0'
};
