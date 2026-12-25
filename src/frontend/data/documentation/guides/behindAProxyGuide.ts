import type { Guide } from '../../../components/documentation/GuideView';

const trustProxy = `// absolute.config.ts
export default defineConfig({ trustProxy: true });`;

const rateLimitConfig = `// absolute.config.ts
export default defineConfig({
  rateLimit: {
    limit: 300,
    rules: [
      { limit: 10, path: '/api/upload', windowMs: 60_000 },
      { limit: 100, path: '/api' }
    ]
  }
});`;

const trustedProxies = `export default defineConfig({
  rateLimit: {
    limit: 100,
    windowMs: 60_000,
    trustedProxies: 1,
    trustedProxyCidrs: ['192.0.2.10/32']
  }
});`;

export const behindAProxyGuide: Guide = {
	id: 'behind-a-proxy',
	intro: 'Tell the server which forwarded headers to believe when it runs behind a load balancer, CDN or nginx, and limit request rates by the real client.',
	sections: [
		{
			blocks: [
				'Behind a proxy the server sees the proxy’s request: often plain HTTP, sometimes an internal host name, always the proxy’s address. The proxy reports the original in forwarded headers.',
				{
					columns: ['What', 'Header', 'Believed'],
					rows: [
						[
							'The original scheme',
							'`x-forwarded-proto`, `Forwarded`',
							'Always'
						],
						[
							'The original host',
							'`x-forwarded-host`, `Forwarded`',
							'Only with `trustProxy`'
						],
						[
							'The client address',
							'`x-forwarded-for`',
							'Only for rate limits, from the proxies you list'
						]
					]
				},
				'The scheme needs no setting. It only decides `Secure` cookies, HSTS and `https://` links, and a client that lies about it harms only itself. So a platform that terminates TLS and passes `Host` through works with nothing configured.'
			],
			id: 'headers',
			title: 'What the Server Believes'
		},
		{
			blocks: [
				{ code: trustProxy, language: 'typescript' },
				'Or set `ABSOLUTE_TRUST_PROXY=1`, which wins over the config. The server then reads the host the browser asked for from `x-forwarded-host`. That host is used by:',
				{
					terms: [
						{
							description:
								'It matches the host the browser asked for, not the upstream name.',
							term: 'i18n’s domain strategy'
						},
						{
							description: 'They are built from that host.',
							term: 'hreflang links'
						},
						{
							description:
								'When a browser sends no `Sec-Fetch-Site`, `Origin` is compared with that host. Behind a proxy that rewrites `Host`, the check refuses the post without this setting.',
							term: 'The form action CSRF check'
						}
					]
				},
				{
					note: 'Leave it off when clients can reach the server without the proxy, or when the server terminates TLS itself. Otherwise a client chooses where your absolute links point. Have the proxy overwrite `x-forwarded-host`; an invalid value is ignored even when trusted.',
					variant: 'warning'
				}
			],
			id: 'trust-proxy',
			title: 'Trusting the Forwarded Host'
		},
		{
			blocks: [
				'The built-in limiter refuses requests in `onRequest`, before any handler runs, with `429` and `Retry-After`. Every response carries `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`.',
				{ code: rateLimitConfig, language: 'typescript' },
				'The longest matching `path` wins, so `/api/upload` above is stricter than `/api`, not hidden by it.',
				{
					columns: ['What', 'Limited'],
					rows: [
						['Your routes', 'Only when `limit` or a rule says so'],
						[
							'The web vitals endpoint',
							'60 a minute per client by default, when mounted'
						],
						[
							'The web vitals summary',
							'600 a minute per client by default, when mounted'
						],
						[
							'Health endpoints',
							'Never by a global `limit`; a rule that names one still applies'
						]
					]
				},
				'At most `maxKeys` clients (default 10,000) are tracked, and the least recently seen is dropped first. Counters belong to each process, so two instances behind a balancer each allow the configured rate.'
			],
			id: 'rate-limiting',
			title: 'Rate Limiting'
		},
		{
			blocks: [
				'By default a request is counted by the connection address. Behind a proxy that is the proxy, so every client shares one bucket. `trustProxy` does not change this: a header the client could set would give it a fresh limit on every request.',
				'Name the proxies instead. The limiter walks `x-forwarded-for` from the right and only reads the next address once the hop before it matched one of your networks.',
				{ code: trustedProxies, language: 'typescript' },
				{
					terms: [
						{
							description:
								'How many proxies sit between the socket and the client.',
							term: '`trustedProxies`'
						},
						{
							description:
								'The networks those proxies connect from. Each hop must match one.',
							term: '`trustedProxyCidrs`'
						},
						{
							description:
								'With one proxy, read a single address header that it overwrites instead.',
							term: '`clientIpHeader`'
						},
						{
							description:
								'IPv6 clients share a /64 by default. Set `128` to count each address.',
							term: '`ipv6Prefix`'
						}
					]
				},
				{
					note: '`rateLimit.trustProxy` was removed and now stops the server at startup. Replace it with `trustedProxies` and `trustedProxyCidrs`.',
					title: 'Upgrading',
					variant: 'info'
				},
				'Test a few distinct clients and one repeated client through each real ingress before you deploy.'
			],
			id: 'client-address',
			title: 'Counting by the Real Client'
		}
	],
	title: 'Behind a Proxy and Rate Limiting'
};
