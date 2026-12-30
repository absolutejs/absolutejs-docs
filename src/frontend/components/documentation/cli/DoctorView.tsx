import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import { DocsNavigation } from '../DocsNavigation';
import {
	doctorCommand,
	doctorOutput
} from '../../../data/documentation/cliUtilityDocsCode';
import {
	h1Style,
	mainContentStyle,
	paragraphLargeStyle,
	paragraphSpacedStyle,
	sectionStyle
} from '../../../styles/docsStyles';
import {
	gradientHeadingStyle,
	heroGradientStyle
} from '../../../styles/gradientStyles';
import { AnchorHeading } from '../../utils/AnchorHeading';
import { PrismPlus } from '../../utils/PrismPlus';
import { TerminalFrame } from '../../utils/TerminalFrame';
import { MobileTableOfContents } from '../../utils/MobileTableOfContents';
import { TableOfContents, TocItem } from '../../utils/TableOfContents';

const tocItems: TocItem[] = [
	{ href: '#usage', label: 'Usage' },
	{ href: '#checks', label: 'What it checks' },
	{ href: '#packages', label: 'Package diagnostics' }
];

export const DoctorView = ({
	currentPageId,
	onNavigate,
	themeSprings,
	tocOpen,
	onTocToggle,
	isMobileOrTablet
}: DocsViewProps) => {
	const showDesktopToc = !isMobileOrTablet;

	return (
		<div
			style={{
				display: 'flex',
				flex: 1,
				minHeight: 0,
				overflowX: 'hidden',
				overflowY: 'auto',
				position: 'relative'
			}}
		>
			<div style={mainContentStyle(isMobileOrTablet)}>
				<animated.div style={heroGradientStyle(themeSprings)}>
					<h1 id="doctor" style={h1Style(isMobileOrTablet)}>
						absolute doctor
					</h1>
					<p style={paragraphLargeStyle}>
						One command to answer “why won’t it start?” — a health
						check of your project and environment.
					</p>
				</animated.div>

				<section style={sectionStyle}>
					<AnchorHeading
						id="usage"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Usage
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Run <code>absolute doctor</code> from your project root.
						In beta.514 and later this runs the framework checks and
						quick checks from installed direct dependencies. Run it
						in a trusted project. For a metadata check that skips
						framework configuration and provider code, use{' '}
						<code>absolute doctor --metadata-only</code>.
					</p>
					<PrismPlus
						codeString={doctorCommand}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						The Doctor preview adds an opt-in compiler report. In a
						trusted project with Bun 1.5, run{' '}
						<code>
							absolute-doctor --compiler --entry src/server.ts
						</code>{' '}
						to inspect compiler diagnostics. Ordinary Doctor checks
						skip compilation.
					</p>
					<p style={paragraphSpacedStyle}>
						For offline review, save Bun’s{' '}
						<code>--explain=json</code> output and run{' '}
						<code>
							absolute-doctor --compiler --evidence after.ndjson
							--baseline before.ndjson --json
						</code>
						. Omit <code>--baseline</code> for one report. Keep raw
						diagnostics private because they may include local paths
						and source details.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="checks"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						What it checks
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						The Bun runtime, that <code>@absolutejs/absolute</code>{' '}
						resolves, that <code>absolute.config.ts</code> loads,
						that each configured framework’s <code>pages</code>{' '}
						directory exists, that every <code>getEnv()</code>{' '}
						variable is set, and whether the dev port is free.
					</p>
					<TerminalFrame
						command={doctorOutput.command}
						output={doctorOutput.output}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="packages"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Package diagnostics
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Use <code>--list</code> to see which installed
						dependencies participate. Manifests supply environment
						key names and peer requirements. Conditional settings
						and live services can be skipped. A skipped check means
						Doctor lacks evidence to verify it.
					</p>
					<p style={paragraphSpacedStyle}>
						Focus on an official package with{' '}
						<code>absolute doctor --queue</code> or select any
						participating package by its exact name with{' '}
						<code>--package @vendor/jobs</code>. Repeat selectors to
						combine them. Focused checks skip framework
						configuration and unrelated packages. <code>--all</code>{' '}
						requests detailed local checks.{' '}
						<code>--framework-only</code> keeps the original
						framework checks.
					</p>
					<p style={paragraphSpacedStyle}>
						Doctor 0.5 checks the running Bun version and matches
						adapter contracts across direct dependencies. For
						example,
						<code> absolute doctor --queue --json</code> lists
						compatible stores in <code>adapter.packages</code>. A
						match shows availability. Your application still chooses
						the store.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.18 or AbsoluteJS beta.535, run{' '}
						<code>absolute doctor --discover</code> to check the
						dataset and search paths in Discover 0.3.4. A company
						lookup alone cannot find people. Pair extraction with a
						search or research callback. Use{' '}
						<code>absolute doctor --engagement</code> with
						Engagement 0.0.14, Apollo 0.0.20 and Moltsets 0.0.3 to
						review provider inputs without spending credits.
					</p>
					<p style={paragraphSpacedStyle}>
						Starting with AbsoluteJS beta.545,{' '}
						<code>absolute doctor</code> checks configured frontend
						directories, installed runtimes, compiler versions and
						page name collisions. In a workspace, set{' '}
						<code>ABSOLUTE_WORKSPACE_SERVICE_NAME</code> to select
						the app.
					</p>
					<p style={paragraphSpacedStyle}>
						After <code>absolute build</code>, run{' '}
						<code>
							absolute doctor --framework-only --production
						</code>{' '}
						from the same project root. Doctor checks the build
						manifest, server bundles, hydration entries and local
						browser imports on disk. Pages marked{' '}
						<code>client: 'none'</code> can omit hydration. Keep the
						generated Ember server files with the project. If a
						chunk is missing, rebuild and copy the complete output.
					</p>
					<p style={paragraphSpacedStyle}>
						With AbsoluteJS beta.546, run{' '}
						<code>
							absolute doctor --browser http://localhost:3000
						</code>{' '}
						against a running app. Install the optional driver once
						with <code>bun add -d playwright</code> and{' '}
						<code>bunx playwright install chromium</code>. Doctor
						opens a fresh headless Chromium session and reports
						hydration errors, failed islands, uncaught exceptions,
						console errors and failed asset requests. The report
						omits raw browser messages and request URLs.
					</p>
					<p style={paragraphSpacedStyle}>
						For a client route, try{' '}
						<code>
							absolute doctor --browser http://localhost:3000
							--ready '#home[data-hydrated=true]' --navigate
							/products --arrived '#products[data-hydrated=true]'
							--json
						</code>
						. Use visible markers your app sets after client
						startup. Doctor clicks a visible same-tab link to that
						exact route and fails on a full reload. Choose a safe
						destination on a trusted app. A click can trigger
						application actions. Omit <code>--navigate</code> on
						pages that intentionally reload.
					</p>
					<p style={paragraphSpacedStyle}>
						Browser mode defaults to framework checks. Add{' '}
						<code>--production</code> for local build checks or{' '}
						<code>--all</code> to include package providers. Without
						readiness markers, Doctor only reports errors observed
						during the short visit. A clean report cannot prove that
						every component became interactive.
					</p>
					<p style={paragraphSpacedStyle}>
						With AbsoluteJS beta.547, save repeatable journeys in{' '}
						<code>absolute.config.ts</code>. Use root-relative paths
						including any app prefix. Each step follows a visible
						link in the same document. Choose markers the client
						sets after hydration.
					</p>
					<PrismPlus
						codeString={`import { defineConfig } from '@absolutejs/absolute'

export default defineConfig({
  doctor: {
    browser: {
      catalog: {
        path: '/',
        ready: '#home[data-hydrated=true]',
        steps: [
          { navigate: '/products', arrived: '#products[data-hydrated=true]' },
          { navigate: '/', arrived: '#home[data-hydrated=true]' }
        ]
      },
      about: { path: '/about', ready: 'main' }
    }
  }
})`}
						language="typescript"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						List names offline, then point Doctor at a running app.
						Repeat <code>--scenario</code> to select several
						journeys in order. Use <code>--scenario all</code> on
						its own to select every journey.
					</p>
					<PrismPlus
						codeString={`absolute doctor --list-scenarios
absolute doctor --browser http://localhost:3000 --scenario catalog
absolute doctor --browser "$APP_ORIGIN" --scenario all --json`}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						In CI, set <code>APP_ORIGIN</code> to the scheme, host
						and optional port. Doctor validates the configuration
						before opening Chromium and runs one isolated session at
						a time. Each journey has a 60-second limit. A failed
						check stops that journey and the next one still runs.
						JSON checks include the scenario name and a one-based
						step number for link checks. Exit code 1 indicates
						failed checks and 2 indicates invalid arguments or
						scenario configuration.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.29 or AbsoluteJS beta.548, run{' '}
						<code>
							absolute doctor --observability --production
						</code>{' '}
						to compare managed browser and relay project IDs,
						credential configuration, masking and sampling. Static
						checks use installed direct dependencies and never send
						reports. Use <code>--all --production</code> to include
						Beacon, Replay, Diagnostics, Errors, Metrics and
						Telemetry where installed.
					</p>
					<p style={paragraphSpacedStyle}>
						To test real delivery, use a disposable local app and a
						dedicated test receiver. Configure Observability 0.8.4
						or later with error and replay sampling enabled, input
						masking on and test consent granted. Add{' '}
						<code>--probe-observability</code> only when you want to
						send a synthetic error and a recording of the page. A
						local relay can still forward that recording to a remote
						service. Keep real user data out of the test.
					</p>
					<PrismPlus
						codeString={`absolute doctor --browser http://127.0.0.1:3000 --probe-observability --json`}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						The probe runs on a loopback address after the page or
						one named scenario succeeds. Chromium fills a temporary
						input and dispatches a test error. Doctor waits up to 12
						seconds for both managed relay acknowledgments, matching
						project and replay IDs and a masked input event.
						Sampling or a disabled recorder can prevent a match. The
						check ends at the relay acknowledgment. Verify storage,
						trace continuity and consent separately.
					</p>
					<p style={paragraphSpacedStyle}>
						With Deploy 0.35 and Doctor 0.27 or AbsoluteJS beta.544,
						run <code>absolute doctor --deploy --production</code>{' '}
						in a project with a direct Deploy dependency. Doctor
						reviews deployment targets, health probes, file
						exclusions and artifact limits without connecting to a
						server.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>inspectDeploymentReadiness</code> in a trusted
						release job with the pinned public key, expected target
						and build configuration, signed receipt, artifact and
						private diagnostics. Supply the migration state and
						completed rollback record. Save only the summary
						privately and run{' '}
						<code>
							absolute doctor --deploy --evidence deploy.json
						</code>{' '}
						within one minute. The summary is advisory. Keep
						signature verification and migration checks in the
						deployment job.
					</p>
					<p style={paragraphSpacedStyle}>
						Run <code>absolute doctor --dispatch --production</code>{' '}
						with Dispatch 0.10 and Doctor 0.26 or AbsoluteJS
						beta.543. Check channel adapters, callback URLs,
						failover storage and push retries without sending
						messages. Use <code>--dispatch-twilio</code> to focus on
						one adapter.
					</p>
					<p style={paragraphSpacedStyle}>
						For runtime checks, pass existing provider readiness
						reports and push fanout results to{' '}
						<code>inspectDispatchReadiness</code>. Use the oldest
						observation time in milliseconds. Save the summary
						privately and run{' '}
						<code>
							absolute doctor --dispatch --evidence dispatch.json
						</code>{' '}
						within one minute. Provider acceptance does not confirm
						device delivery. Reconcile uncertain outcomes before
						retrying.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>absolute doctor --voice --production</code>{' '}
						with Voice beta.691 and Doctor 0.25 or AbsoluteJS
						beta.542. Doctor checks the WebSocket path, turn and
						completion callbacks, session storage and the choice of
						speech recognition or realtime input. It flags in-memory
						production stores and checks adapter roles, credentials
						and supported streaming formats offline.
					</p>
					<p style={paragraphSpacedStyle}>
						Select one installed adapter with a command such as{' '}
						<code>absolute doctor --voice-deepgram</code>. For
						example, Flux turn thresholds and Nova diarization
						belong to different model families. OpenAI Realtime
						expects raw mono PCM at 24 kHz. Gemini Live also accepts
						16 kHz.
					</p>
					<p style={paragraphSpacedStyle}>
						Save the JSON from{' '}
						<code>inspectVoiceReadiness(report)</code> using your
						existing{' '}
						<code>buildVoiceProductionReadinessReport</code> result.
						Run{' '}
						<code>
							absolute doctor --voice --evidence voice.json
						</code>{' '}
						within one minute. The summary preserves the check time
						and covers provider activity, fallback recovery and
						session failures. Include media quality and routing
						proofs for those checks. Keep the full report and audio
						private.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>absolute doctor --agent --production</code>{' '}
						with Doctor 0.30 or AbsoluteJS beta.549 to review stack
						components and Agent subpaths. For standalone
						dependencies, select <code>--agent-runtime</code>,{' '}
						<code>--agent-memory</code>,{' '}
						<code>--agent-sandbox</code>, <code>--agent-inbox</code>
						, <code>--agent-control</code>, <code>--mcp</code> or{' '}
						<code>--a2a</code>. Use <code>--all --production</code>{' '}
						for mixed imports.
					</p>
					<p style={paragraphSpacedStyle}>
						Check run budgets separately from per-claim limits.
						Doctor can flag memory stores, unconditional grant
						approvals, shared task keys and incomplete tool
						registrations. It never invokes tools. Test tenant
						isolation and restarts separately.
					</p>
					<p style={paragraphSpacedStyle}>
						In trusted code with Agent 0.39, save the JSON from{' '}
						<code>await inspectAgentReadiness(stack)</code>{' '}
						privately. Hooks can contact live services. Run{' '}
						<code>
							absolute doctor --agent --evidence agent.json
						</code>{' '}
						within one minute. Missing or failed capabilities fail
						the check. A declared capability without a passing hook
						warns.
					</p>
					<p style={paragraphSpacedStyle}>
						Use{' '}
						<code>
							absolute doctor --agent-exchange --production
						</code>{' '}
						for the Exchange core with Doctor 0.31 or AbsoluteJS
						beta.550. Select the direct adapters you use, such as{' '}
						<code>--agent-exchange-oauth</code> and{' '}
						<code>--agent-exchange-oauth-stores</code>, or use{' '}
						<code>--all --production</code>. Doctor checks
						permissions, mandates, credential handling, replay
						storage and destinations offline.
					</p>
					<p style={paragraphSpacedStyle}>
						With{' '}
						<code>
							@absolutejs/agent-exchange-provider-conformance
						</code>{' '}
						0.4 installed directly, save{' '}
						<code>inspectOAuthConformance(descriptor)</code> as
						private JSON. This checks declared capabilities. Unknown
						features fail the hardened profile. Within one minute
						run{' '}
						<code>
							absolute doctor
							--agent-exchange-provider-conformance --evidence
							exchange.json
						</code>
						.
					</p>
					<p style={paragraphSpacedStyle}>
						For A2A evidence,{' '}
						<code>await inspectSandboxA2aConformance(target)</code>{' '}
						executes requests. Use only an isolated sandbox with
						synthetic data, separate test credentials and{' '}
						<code>acknowledgeExecution: "sandbox-only"</code>.
						Review its report with the same command. Doctor never
						starts the suite automatically.
					</p>
					<p style={paragraphSpacedStyle}>
						Use{' '}
						<code>
							absolute doctor --agency --execution --production
						</code>{' '}
						with Doctor 0.32 or AbsoluteJS beta.551 to review
						policies, evidence verifiers, credential access and
						worker leases. Add <code>--agent-trust</code> and{' '}
						<code>--agent-discovery</code> for direct dependencies.
						Select <code>--agent</code> for Agent subpaths. Doctor
						reads source without running the application.
					</p>
					<p style={paragraphSpacedStyle}>
						Execution 0.16 checks existing active adapters too.
						Before upgrading, rerun the five complete adapter
						suites, issue signed certificates and check registry
						inventory. Agent 0.40 uses the new Execution peer. Save
						the result of{' '}
						<code>
							inspectAgentConformance(reports,
							'execution-adapter')
						</code>{' '}
						privately and run{' '}
						<code>
							absolute doctor --agent-conformance --evidence
							report.json
						</code>{' '}
						within one minute. This checks reported results only.
						The registry still verifies retained evidence.
					</p>
					<p style={paragraphSpacedStyle}>
						Use{' '}
						<code>absolute doctor --mcp --a2a --production</code>{' '}
						with Doctor 0.33 or AbsoluteJS beta.552. Select only
						installed packages. Doctor checks bearer verification,
						OAuth discovery, task ownership settings and Agent Card
						interfaces. Use <code>--webmcp</code> for browser tool
						exposure and passkey approvals,{' '}
						<code>--agents-mcp</code> for registry endpoints or{' '}
						<code>--agent</code> for Agent subpaths.
					</p>
					<p style={paragraphSpacedStyle}>
						For runtime checks, run the MCP, A2A or WebMCP suites
						from <code>@absolutejs/agent-conformance</code> in an
						isolated harness. Save{' '}
						<code>inspectAgentConformance(reports)</code> privately
						and use{' '}
						<code>
							absolute doctor --agent-conformance --evidence
							report.json
						</code>{' '}
						within a minute. Check which suites are listed. Doctor
						reads results without contacting a server or executing
						your tools.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>absolute doctor --ai --production</code> with
						AI 0.11 and Doctor 0.24 or AbsoluteJS beta.541. This
						checks provider credentials, token callbacks and
						endpoint URLs offline. Dynamic configuration needs
						runtime verification.
					</p>
					<p style={paragraphSpacedStyle}>
						To check tool schemas and input and output budgets, save
						the JSON from{' '}
						<code>
							await inspectAIReadiness(provider, params, &#123;
							recovery &#125;)
						</code>
						. Use approved synthetic input because token counting
						may send data to each configured fallback. A partial
						count excludes hosted content.
					</p>
					<p style={paragraphSpacedStyle}>
						For a running request,{' '}
						<code>observeAIStream(options, record)</code> wraps the
						usual fallback stream. It reports duration, attempts and
						completion without generating a second response. Save
						either report privately and run{' '}
						<code>absolute doctor --ai --evidence ai.json</code>{' '}
						within one minute. A successful fallback warns about
						earlier failed attempts.
					</p>
					<p style={paragraphSpacedStyle}>
						With <code>@absolutejs/slo</code> 0.2, run{' '}
						<code>absolute doctor --slo</code> or{' '}
						<code>absolute-doctor --slo</code> to check window
						lengths, sample counts and release policies. Set{' '}
						<code>maxAgeMs</code> and choose{' '}
						<code>burn: false</code> for a budget-only decision or
						pass every configured pair. Use one SLO ID, objective
						and end time across the pairs.
					</p>
					<p style={paragraphSpacedStyle}>
						Mark a measurement complete only when the collector
						covered the full window. Missing or stale evidence
						blocks release and holds the incident state. With
						verified evidence, spending exactly 100% of the error
						budget blocks release and opens a closed incident.
						Doctor cannot verify live collector coverage.
					</p>
					<p style={paragraphSpacedStyle}>
						With Audit 0.3 installed, run{' '}
						<code>absolute doctor --audit</code> or{' '}
						<code>absolute-doctor --audit</code>. Doctor checks sink
						construction, callbacks, pending limits and outbox
						worker settings. Await each append and handle partial
						delivery by sink index. Use <code>bestEffort</code> only
						for optional mirrors. For durable delivery, stage one
						outbox row per tenant, event and destination in the
						business transaction. Reconcile uncertain writes before
						authorizing a replay. Test rollback, storage permissions
						and shutdown in your runtime.
					</p>
					<p style={paragraphSpacedStyle}>
						With Logs 0.3 installed, run{' '}
						<code>absolute doctor --logs</code> or{' '}
						<code>absolute-doctor --logs</code>. Doctor checks log
						levels, sink wiring, callback types, file rotation
						settings and buffer limits. The logger and its children
						share a default limit of 1,024 pending events. When
						full, they drop the newest event. Monitor{' '}
						<code>metrics().dropped</code> and handle{' '}
						<code>LogDrainError</code> when awaiting flush or close.
						Test redaction and file permissions in your runtime.
					</p>
					<p style={paragraphSpacedStyle}>
						With Incidents 0.2 installed, run{' '}
						<code>absolute doctor --incidents</code> or{' '}
						<code>absolute-doctor --incidents</code>. Doctor checks
						escalation delays, tenant and provider IDs, timing,
						store contract 2 and required callbacks. Dynamic inputs
						need runtime verification. Confirm that the provider
						permanently deduplicates retries with the same key. Test
						that expired workers cannot complete a newer lease,
						acknowledgement suppresses queued pages and recovery
						reaches only recipients with a confirmed page for that
						episode.
					</p>
					<p style={paragraphSpacedStyle}>
						With Reliability 0.2 installed, run{' '}
						<code>absolute doctor --reliability</code> or{' '}
						<code>absolute-doctor --reliability</code>. Doctor
						checks supported calls for missing scope, invalid
						leases, query-only pools and bare event IDs. It never
						opens the database. Verify migration and inspect
						indeterminate deliveries separately.
					</p>
					<p style={paragraphSpacedStyle}>
						With Health 0.7 installed, run{' '}
						<code>absolute doctor --health</code> or{' '}
						<code>absolute-doctor --health</code> to find duplicate
						initial probe names, invalid timeouts, conflicting
						endpoint paths and reversed thresholds. Doctor reads
						source without contacting dependencies. Health checks
						dynamic settings at runtime. Run your readiness endpoint
						separately to verify the service.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.44 or AbsoluteJS beta.564, use{' '}
						<code>auditRenewalWorker(db, ownerKey)</code> from
						Commerce beta.81 to monitor each merchant independently
						of the scheduler. Save its aggregate report and run{' '}
						<code>
							absolute doctor --commerce --evidence worker.json
						</code>{' '}
						within one minute. Restore expired upgrade holds
						immediately. Investigate missing progress, incomplete
						sweeps, overdue periods and pending reviews privately.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.43 or AbsoluteJS beta.563, run{' '}
						<code>
							absolute doctor --commerce --commerce-stripe
							--production
						</code>{' '}
						to check membership scope and subscription references.
						Run <code>auditMemberships</code> on the server. Save
						only its evidence object and run{' '}
						<code>
							absolute doctor --commerce --evidence
							memberships.json
						</code>{' '}
						within one minute. Review provider differences and
						pending credit delivery privately.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.42 or AbsoluteJS beta.562, run{' '}
						<code>
							absolute doctor --commerce --commerce-stripe
							--production
						</code>{' '}
						to check dispute review and evidence wiring. Save only
						the evidence from <code>auditDisputes</code> and run{' '}
						<code>
							absolute doctor --commerce --evidence disputes.json
						</code>{' '}
						within one minute. Check open disputes and deadlines
						privately. A confirmed loss can still block fulfillment.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.41 or AbsoluteJS beta.561, use{' '}
						<code>absolute doctor --commerce --production</code> to
						check return quantities, inspection decisions and
						exchange payment wiring. Save only the evidence from{' '}
						<code>auditReturns</code> and run{' '}
						<code>
							absolute doctor --commerce --evidence returns.json
						</code>{' '}
						within one minute. Review unassigned cases and stale
						reservations privately.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.40 or AbsoluteJS beta.560, run{' '}
						<code>absolute doctor --commerce --production</code> to
						check loyalty helpers and referral wiring. Save only{' '}
						<code>auditLoyalty</code> evidence and run{' '}
						<code>
							absolute doctor --commerce --evidence loyalty.json
						</code>{' '}
						within one minute. Investigate journal differences and
						use <code>reviewLoyalty</code> to find refund
						shortfalls.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.39 or AbsoluteJS beta.559, use{' '}
						<code>absolute doctor --commerce --production</code> to
						check gift cards and store credit. Commerce beta.72
						requires an assigned owner, currency and verified
						opening balance. Keep card codes private.
					</p>
					<p style={paragraphSpacedStyle}>
						Save only the evidence from <code>auditGiftCards</code>{' '}
						and run{' '}
						<code>
							absolute doctor --commerce --evidence balances.json
						</code>{' '}
						within one minute. Review conflicts before spending. A
						paid order in <code>gift_card_review</code> requires a
						separate payment and balance check before recovery.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.38 or AbsoluteJS beta.558, run{' '}
						<code>absolute doctor --commerce --production</code> to
						check discounts. Commerce beta.71 accepts one{' '}
						<code>discountCode</code> per durable checkout. Migrate
						the redemption table and assign an owner and currency to
						existing codes.
					</p>
					<p style={paragraphSpacedStyle}>
						A paid order in <code>discount_review</code> waits for
						merchant review. Check the original offer and capacity
						before recovery with{' '}
						<code>expectedDiscountOrderId</code>. Alternatively,
						request cancellation and a refund. Refunds preserve
						consumed uses.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.37 or AbsoluteJS beta.557, run{' '}
						<code>absolute doctor --commerce --production</code> to
						check counted stock. Commerce 0.40.1-beta.70 requires
						the reservation table and durable checkout for{' '}
						<code>deny</code> variants. Drain old checkouts and
						migrate every worker together. Set{' '}
						<code>inventoryHoldMs</code> to match your payment
						window. The default is 30 minutes.
					</p>
					<p style={paragraphSpacedStyle}>
						A paid order in <code>inventory_review</code> has no
						fulfillment job. Review the private checkout findings.
						After restocking, an authorized operator can call{' '}
						<code>recover</code> with the payment reference and{' '}
						<code>expectedInventoryOrderId</code>. Alternatively,
						request cancellation and run the refund worker.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.36 or AbsoluteJS beta.555, run{' '}
						<code>absolute doctor --commerce --production</code> and
						select the adapters you use with{' '}
						<code>--commerce-customcat</code>,{' '}
						<code>--commerce-dubow</code>,{' '}
						<code>--commerce-easypost</code> or{' '}
						<code>--commerce-operations-procurement</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						Commerce 0.40.1-beta.69 blocks repeat submission after
						an ambiguous fulfillment request. Use the fulfillment
						service’s <code>audit</code> method and save only{' '}
						<code>page.evidence</code>. Run{' '}
						<code>
							absolute doctor --commerce --evidence
							fulfillment.json
						</code>{' '}
						within one minute. Review the private supplier order and
						both IDs before authorizing <code>recover</code>. Use{' '}
						<code>retry</code> only for failures before submission.
					</p>
					<p style={paragraphSpacedStyle}>
						Keep the original shipment and rate IDs. EasyPost
						0.19.19-beta.6 rejects an unavailable rate. Read an
						existing label with <code>inspectLabel</code>. For
						procurement, check the partner receipt against the exact
						original document before considering a resend.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.35 or AbsoluteJS beta.554, use{' '}
						<code>
							absolute doctor --commerce --commerce-nmi
							--production
						</code>{' '}
						to review checkout recovery and merchant settings.
						Commerce 0.40.1-beta.68 works with the settlement
						readers in Commerce NMI 0.1.0-beta.3 and Commerce Stripe
						0.25.1-beta.18. Use a live server-side reader for the
						stored installation. NMI requires an exact transaction
						match. Supply a trusted order mapping for older merchant
						IDs.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>createStorefrontPaymentReconciliation</code>{' '}
						from <code>@absolutejs/commerce/drizzle</code>. Save
						only <code>page.evidence</code> from each audit page and
						run{' '}
						<code>
							absolute doctor --commerce --evidence
							reconciliation.json
						</code>{' '}
						within one minute. Keep findings private and follow the
						cursor to the end. Verify prior fulfillment before
						authorizing recovery of a missing order in the
						application. Doctor never charges a card or queues
						fulfillment.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.34 or AbsoluteJS beta.553, run{' '}
						<code>absolute doctor --wallet --production</code> or
						use <code>--agent</code> for the Wallet export in Agent
						0.41. Wallet 0.12 requires atomic funding. Custom stores
						can implement <code>withFundingTransaction</code> to
						commit policy checks and journal writes together.
					</p>
					<p style={paragraphSpacedStyle}>
						Run{' '}
						<code>
							absolute doctor --billing --commerce
							--commerce-stripe --production
						</code>{' '}
						to check credit commands, handoff returns, retry keys
						and webhook handling. Select{' '}
						<code>--commerce-square</code> for terminal signing
						inputs or <code>--wallet-stripe</code> for receipt and
						reconciliation settings. Verify signatures against the
						original request body.
					</p>
					<p style={paragraphSpacedStyle}>
						For delayed Stripe payments, use Commerce 0.40.1-beta.67
						and Commerce Stripe 0.25.1-beta.17 or later. Subscribe
						to asynchronous success and failure events. Check older
						orders against Stripe before shipping because an unpaid
						session can report checkout completion.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.22 or AbsoluteJS beta.539, save the JSON
						from{' '}
						<code>
							await probeStripeWalletWebhook(options, adapter)
						</code>{' '}
						and run{' '}
						<code>
							absolute doctor --wallet-stripe --evidence
							stripe.json
						</code>{' '}
						within one minute. This uses synthetic signed events.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.23 or AbsoluteJS beta.540, use Wallet 0.12
						and Wallet Stripe 0.6 to check a real payment. Call{' '}
						<code>createStripeWalletReconciler</code> with your
						endpoint and receipt store, then call{' '}
						<code>receive(request)</code> on the original signed
						POST. After funding, call <code>reconcile</code> with
						the event ID, trusted order and wallet store. Save only
						the redacted result and run{' '}
						<code>
							absolute doctor --wallet-stripe --production
							--evidence settlement.json
						</code>{' '}
						within one minute. Production requires live mode. An
						available balance and matching journal do not establish
						payout. Include <code>payoutId</code> to check
						membership in a paid automatic payout.
					</p>
					<p style={paragraphSpacedStyle}>
						Wallet 0.12 rejects funding on custom stores without
						atomic policy support. Save{' '}
						<code>inspectWalletFundingPolicy(store)</code> as JSON
						and run{' '}
						<code>
							absolute doctor --wallet --evidence policy.json
						</code>{' '}
						to check the configured capability. For custom SQL
						stores, bind all writes to the same transaction using{' '}
						<code>postgresFundingTransaction</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						To reconcile a funding event, save the result of{' '}
						<code>await inspectWalletFunding(store, event)</code>{' '}
						and use <code>--wallet --evidence wallet.json</code>.
						For Billing 0.20.3, use{' '}
						<code>inspectCreditReceipt</code> from{' '}
						<code>@absolutejs/billing/prepaid</code> with the
						expected account, operation and command, then run{' '}
						<code>
							absolute doctor --billing --evidence receipt.json
						</code>
						. A matching local record cannot establish provider
						settlement.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.20 or AbsoluteJS beta.537, save the JSON
						from <code>worker.diagnostics()</code> in Queue 0.10.10
						or <code>pool.diagnostics()</code> in Compute 0.12.2.
						Within one minute run{' '}
						<code>
							absolute doctor --queue --evidence queue.json
						</code>{' '}
						or{' '}
						<code>
							absolute doctor --compute --evidence compute.json
						</code>
						. Capture the report in the running process. Queue
						reports lease risks and lost claims. Compute
						distinguishes reserved capacity from saturation and
						shows whether work completed after a worker incident.
						Each of these reports describes one instance.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.21 or AbsoluteJS beta.538, import the
						capture helpers from{' '}
						<code>@absolutejs/doctor/workers</code>. Use{' '}
						<code>workerMember(slot, worker)</code> in each process
						with a unique slot starting at 1. Collect the results
						and pass them to{' '}
						<code>
							workerFleet('@absolutejs/queue', expected, members)
						</code>
						. Take the expected count from your deployment. Use the
						same evidence flag with the saved JSON within one
						minute. Missing, stale or duplicate members fail the
						check. For Compute, pass the pool and use{' '}
						<code>@absolutejs/compute</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						To verify a retry, save the JSON from{' '}
						<code>await trackJobRecovery(store, jobId)()</code> and
						use{' '}
						<code>
							absolute doctor --queue --evidence recovery.json
						</code>
						. Doctor checks for prior failure and completion of that
						job. For retries that reset attempts, keep the same
						reader and capture both before and after the retry. This
						also works for Compute tasks run through Queue.
					</p>
					<p style={paragraphSpacedStyle}>
						With Sync 4.2 and Doctor 0.19 or AbsoluteJS beta.536,
						save the JSON returned by <code>probeSyncDelivery</code>{' '}
						and run{' '}
						<code>
							absolute doctor --sync --evidence delivery.json
						</code>{' '}
						within one minute. The operator task writes and removes
						a dedicated test row. Doctor checks the saved result for
						commit visibility, delivery to every subscribed client
						and cleanup.
					</p>
					<p style={paragraphSpacedStyle}>
						To check a live Sync 4.1 bus, save the result of{' '}
						<code>engine.probeCluster</code> and run{' '}
						<code>
							absolute doctor --sync --evidence sync-report.json
						</code>{' '}
						within one minute. Only use a report from a trusted
						operator. Doctor reads a local snapshot. It never opens
						a Redis or Postgres connection.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.17 or AbsoluteJS beta.533, run{' '}
						<code>absolute doctor --sync --production</code> before
						scaling out. Doctor warns about process-local buses and
						checks the adapters passed to{' '}
						<code>connectCluster</code> and{' '}
						<code>registerCrdt</code>. It reads source without
						connecting to Redis or Postgres.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.16 or AbsoluteJS beta.532, run{' '}
						<code>
							absolute doctor --policy --outcomes
							--agent-reputation --production
						</code>{' '}
						to review process-local stores and literal{' '}
						<code>allowUnverified: true</code>. You can also pair{' '}
						<code>--production</code> with <code>--all</code>.
						Setting <code>NODE_ENV=production</code> enables the
						same warnings during source scans.
					</p>
					<p style={paragraphSpacedStyle}>
						Doctor checks store contracts and Drizzle peer versions.
						It names the migration helper for the selected store. It
						leaves database access, migrations and data movement to
						the app. Policy and Agent Reputation also support a
						direct PostgreSQL client. Those stores use different
						tables from Drizzle.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.15 or AbsoluteJS beta.531, use{' '}
						<code>absolute doctor --commerce</code> to check
						payment, shipping and email adapters. Doctor checks the
						payment input to <code>createStorefrontCheckout</code>{' '}
						separately. Run{' '}
						<code>absolute doctor --commerce-barcodes</code> for
						browser and ZPL printer dependencies, transport
						arguments and resolution. Both checks work offline.
					</p>
					<p style={paragraphSpacedStyle}>
						With Blob 0.8 and AbsoluteJS beta.530 or Doctor 0.14,
						run <code>absolute doctor --blob</code> to check local
						roots, S3 buckets and clients, and SDK versions for the
						selected store. UploadThing checks for{' '}
						<code>UPLOADTHING_TOKEN</code> when no API or token is
						supplied. Dynamic values may be skipped. No requests are
						made to storage providers.
					</p>
					<p style={paragraphSpacedStyle}>
						With AbsoluteJS beta.529 or Doctor 0.13 and Auth
						0.113.3, run <code>absolute doctor --auth</code> to
						check session stores, verification providers and literal
						session settings. Doctor recognizes <code>auth</code>{' '}
						from the root and
						<code> @absolutejs/auth/server</code>, plus the root
						<code> createAuthApplications</code> entry point.
					</p>
					<p style={paragraphSpacedStyle}>
						For example,{' '}
						<code>providersFromEnv({'{ google: {} }'})</code>
						in <code>providersConfiguration</code> activates checks
						for
						<code> GOOGLE_CLIENT_ID</code> and{' '}
						<code>GOOGLE_CLIENT_SECRET</code>. Key presence does not
						verify credentials. Manual credentials and custom
						environments stay unverified. Run{' '}
						<code>absolute doctor --auth-twilio</code> for the
						Twilio adapter prerequisites.
					</p>
					<p style={paragraphSpacedStyle}>
						With Doctor 0.9, run{' '}
						<code>absolute doctor --voice --json</code> to check
						which adapter factories appear in direct Voice calls.
						For example, a Deepgram speech recognizer in the
						text-to-speech slot fails the contract check. Look for
						<code> source.file</code> and <code>source.line</code>.
						A slot result identifies a specific call. A factory
						result alone leaves the host unknown.
					</p>
					<p style={paragraphSpacedStyle}>
						Focused checks and <code>--all</code> use published
						wiring recipes and local JS or TS source. Doctor follows
						simple constants through relative imports and explicit
						re-exports. For example, if <code>server.ts</code> calls{' '}
						<code>voice(settings)</code> with settings imported from{' '}
						<code>./speech</code>, Doctor reports the line in{' '}
						<code>server.ts</code> and checks each adapter where it
						was imported. Doctor also follows aliases in the nearest{' '}
						<code>tsconfig.json</code> or <code>jsconfig.json</code>
						. If <code>@/*</code> maps to <code>src/*</code>, an
						import from <code>@/speech</code> can select{' '}
						<code>src/speech.ts</code>. Doctor reads local and
						installed JSON presets in <code>extends</code>,
						including hoisted dependencies and linked workspace
						packages. For example, an app can extend{' '}
						<code>@team/config/bun.json</code>. Missing or blocked
						presets produce a coverage warning.
					</p>
					<p style={paragraphSpacedStyle}>
						When Doctor follows an alias inherited from a package,
						verify that Bun can load it. If it cannot, preview the
						fix with{' '}
						<code>absolute doctor --voice --fix --dry-run</code>.
						From AbsoluteJS beta.526 or standalone Doctor 0.10, a
						focused repair can add missing <code>paths</code> and{' '}
						<code>baseUrl</code> settings to the consuming app
						config. A general <code>--fix</code> leaves aliases
						alone.
					</p>
					<p style={paragraphSpacedStyle}>
						Review every proposed alias. A local paths table
						replaces the inherited one. Doctor copies the full table
						only when all targets are local and every key starts
						with <code>@/</code>, <code>~/</code> or <code>#</code>.
						It preserves comments and skips conflicts. Remove{' '}
						<code>--dry-run</code> to apply, then test the import in
						Bun. The preset itself stays unchanged.
					</p>
					<p style={paragraphSpacedStyle}>
						From beta.527 or Doctor 0.11, commit the generated{' '}
						<code>tsconfig.json.doctor.json</code> or{' '}
						<code>jsconfig.json.doctor.json</code> with your config.
						After upgrading a preset, run{' '}
						<code>absolute doctor --all</code> to find changes.
						Repeat the focused preview and fix above to update
						untouched aliases. Doctor preserves local edits and
						deletions. From beta.528 or Doctor 0.12, removal checks
						follow constants, concatenations and template literals
						in JS and TS, including tests. If an import could use
						the alias at runtime, Doctor keeps it. Review custom
						loaders and files outside the scan before applying
						removals.
					</p>
					<p style={paragraphSpacedStyle}>
						To start tracking an older copy, preview{' '}
						<code>
							absolute doctor --voice --fix --track-aliases
							--dry-run
						</code>
						. Remove <code>--dry-run</code> to create only the
						tracking file. Use a single root config. From beta.528
						or Doctor 0.12, even one matching alias is enough.
						Partial tracking updates only the keys listed in the
						preview. It leaves custom entries and the base URL alone
						and skips missing and new keys.
					</p>
					<p style={paragraphSpacedStyle}>
						Dynamic settings, cycles, later spreads and wrappers can
						leave wiring unknown. Doctor never executes the source
						it scans. Use <code>--metadata-only</code> to skip
						source analysis and provider execution.
					</p>
					<p style={paragraphSpacedStyle}>
						Inspect adapter requirements with{' '}
						<code>
							absolute doctor --voice-deepgram --fix --dry-run
						</code>
						. For a selected package with one implementation, Doctor
						can add missing required keys to{' '}
						<code>.env.example</code>. Values stay blank. A general
						fix skips adapter keys. Read <code>proposal</code> in
						JSON for suggested actions.
					</p>
					<p style={paragraphSpacedStyle}>
						For package authors, <code>--manifest</code> checks
						local manifest exports and <code>--changelog</code>{' '}
						checks release history. Use <code>--isolated-jsc</code>{' '}
						to probe for JavaScriptCore in a worker. Install the
						corresponding package directly and check{' '}
						<code>--list</code> for provider support.
					</p>
					<p style={paragraphSpacedStyle}>
						With <code>@absolutejs/queue</code> 0.10.5 or later,{' '}
						<code>absolute doctor --queue</code> checks concurrency,
						worker mode and the selected store at direct Queue calls
						in JavaScript and TypeScript. It reads source and
						adapter manifests without importing your app, starting
						workers or contacting a store. Queue 0.10.9 follows
						relative imports, local aliases and aliases inherited
						from installed presets for settings and stores. Runtime
						settings can remain unverified.
					</p>
					<p style={paragraphSpacedStyle}>
						For example, <code>concurrency: 0</code> fails. If{' '}
						<code>runWorker</code> is false, confirm another worker
						consumes the same jobs. A separate process cannot drain
						an in-memory store. See the{' '}
						<a href="/documentation/queue-operations#doctor">
							Queue guide
						</a>
						.
					</p>
					<p style={paragraphSpacedStyle}>
						With <code>@absolutejs/compute</code> 0.12 or later
						installed directly, run{' '}
						<code>absolute doctor --compute</code> to check native
						task sources, Cargo lockfiles, generated bindings and
						libraries for this host. TypeScript-only projects need
						no Rust tools. For prebuilt tasks, Doctor can compare
						embedded signatures without loading the library.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>--compute --build</code> to compare bindings
						with current Rust sources. This requires one selected
						package and cached dependencies. Even <code>--all</code>{' '}
						skips compilation. Cargo runs offline with one job and
						temporary output. Build scripts can still run project
						code. A manual binding can declare its expected
						signature in a sibling <code>.abi.json</code> file.
						Verify hand-written calls separately. See the{' '}
						<a href="/documentation/compute">Compute guide</a>.
					</p>
					<p style={paragraphSpacedStyle}>
						Providers are trusted project code, including
						third-party modules. Each runs in a subprocess with a
						deadline. It retains filesystem and network access. For
						a standalone Bun project install{' '}
						<code>@absolutejs/doctor</code> as a dev dependency and
						use <code>bun run absolute-doctor</code>. Package
						authors can declare{' '}
						<code>absolutejs.doctorContract</code> version 1 and
						export <code>./diagnostics</code>. See the{' '}
						<a href="/documentation/doctor-package">
							provider contract
						</a>
						.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>--json</code> for CI. Failed checks return 1
						and invalid input returns 2. Warnings and skipped checks
						alone return 0. The JSON <code>repairs</code> list
						distinguishes planned, applied and skipped changes.
						Preview keeps the original check results and exit
						status.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>--fix --dry-run</code> to preview missing
						folders and blank keys for <code>.env.example</code>.
						Apply with <code>--fix</code>. Doctor skips conflicting
						paths and preserves existing values. You still need to
						configure the real environment. Focused fixes stay
						within the selected packages. Standalone Doctor 0.4
						supports these same local operations. Provider
						suggestions never become shell commands.
					</p>
					<p style={paragraphSpacedStyle}>
						Starting with AbsoluteJS beta.516,{' '}
						<code>--fix --install</code> is required to edit
						workspace overrides and replace stale packages. Add{' '}
						<code>--dry-run</code> to inspect the affected paths and
						install command first.
					</p>
					<p style={paragraphSpacedStyle}>
						From beta.517, Doctor uses{' '}
						<code>bun install --force --ignore-scripts</code>. Bun
						can download packages but skips lifecycle scripts for
						the project, workspaces and trusted dependencies. Review
						and run any required package setup separately. Earlier
						releases can run install scripts. Doctor still runs
						trusted project configuration and diagnostic providers.
					</p>
					<p style={paragraphSpacedStyle}>
						From beta.518, Doctor builds a temporary installation.
						If Bun fails, the live manifest, lockfiles and
						dependency trees stay in place. Doctor checks the staged
						dependency graph and looks for concurrent edits before
						swapping the outputs. A failed swap triggers rollback.
						If restoration is incomplete, Doctor reports a recovery
						directory.
					</p>
					<p style={paragraphSpacedStyle}>
						From beta.519 Doctor stages beside the project or in
						your home directory on the same filesystem. It estimates
						space from the current installation and copied inputs
						plus 16 MiB. Actual usage can vary. Stop other
						installers and keep custom files outside{' '}
						<code>node_modules</code>. Linked dependency
						directories, negated workspace globs and external local
						packages are unsupported.
					</p>
					<p style={paragraphSpacedStyle}>
						After an interruption, run <code>absolute doctor</code>{' '}
						from the project or a workspace. Preview recovery with{' '}
						<code>absolute doctor --fix --dry-run</code> and restore
						with <code>absolute doctor --fix</code>. Recovery runs
						alone. Run Doctor again for diagnostics. If the local
						CLI is missing, run a separate installation of the same
						version from the affected directory.
					</p>
					<p style={paragraphSpacedStyle}>
						Keep the hidden <code>.absolute-doctor-*</code>{' '}
						directory until recovery finishes. Doctor checks the
						journal and file metadata before restoring backups. If
						paths conflict, keep both copies and inspect the
						reported location. Lost writes, storage failure or
						concurrent edits can still require manual recovery.
					</p>
				</section>
				<DocsNavigation
					currentPageId={currentPageId}
					isMobileOrTablet={isMobileOrTablet}
					onNavigate={onNavigate}
					themeSprings={themeSprings}
				/>
			</div>

			{showDesktopToc && (
				<TableOfContents items={tocItems} themeSprings={themeSprings} />
			)}
			{isMobileOrTablet && onTocToggle && (
				<MobileTableOfContents
					isOpen={tocOpen ?? false}
					items={tocItems}
					onToggle={onTocToggle}
					themeSprings={themeSprings}
				/>
			)}
		</div>
	);
};
