import { animated } from '@react-spring/web';
import { DocsViewProps } from '../../../../types/springTypes';
import { DocsNavigation } from '../DocsNavigation';
import {
	compileCommand,
	compileDynamicFiles,
	compileOutput,
	compilePackageJson,
	compileRun,
	compileRuntimeFiles
} from '../../../data/documentation/staticDocsCode';
import {
	h1Style,
	listItemStyle,
	listStyle,
	mainContentStyle,
	paragraphLargeStyle,
	paragraphSpacedStyle,
	sectionStyle,
	strongStyle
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
import { CompileCliOptions } from './CompileCliOptions';
import { CompileEmbeddedGrid } from './CompileEmbeddedGrid';

const nativeCommands = `bun add @absolutejs/compute@^0.12.0
bun run absolute-compute init src/backend/nativeSum
# Only needed outside absolute dev and production builds
bun run absolute-compute build src/backend/nativeSum
bun run absolute-compute check src/backend/nativeSum`;

const bindingRust = `compute_task! {
    fn qualifies(values: &[u16], min: u32, enabled: bool) -> bool {
        enabled && values.iter().map(|v| *v as u32).sum::<u32>() >= min
    }
}`;

const bindingCommands = `bun run absolute-compute bind src/backend/nativeSum
bun run absolute-compute bind src/backend/nativeSum --check`;

const structuredTask = `compute_task! {
    struct Report { name: String, size: u32, preview: Vec<u8> }
    fn inspect(name: &str, data: Vec<u8>) -> Report {
        Report {
            name: name.to_owned(),
            size: data.len() as u32,
            preview: data.into_iter().take(16).collect()
        }
    }
}`;

const catalogTypes = `compute_types! {
    Catalog;
    struct Item { name: String, qty: u32 }
    enum Issue { Empty, Invalid(String) }
}`;
const lookupRust = `include!("catalog.types.rs");

compute_task! {
    use Catalog;
    fn lookup(item: Item) -> Result<(String, u32), Issue> {
        if item.name.is_empty() { return Err(Issue::Empty); }
        if item.qty == 0 { return Err(Issue::Invalid(item.name)); }
        Ok((item.name, item.qty))
    }
}`;
const lookupCall = `const result = await pool.run(lookup, { name: "tea", qty: 0 });
if (result.ok) {
    const [name, qty] = result.value;
    console.log(name, qty);
} else if (result.error.kind === "Invalid") {
    console.log(result.error.value);
}`;

const binaryRust = `compute_task! {
    fn invert(data: &[u8]) -> Vec<u8> {
        data.iter().map(|x| !x).collect()
    }
}`;

const binaryCall = `import { createPool } from '@absolutejs/compute';
import invert from './invert';

const pool = createPool({
    isolation: 'process',
    maxWorkers: 1,
    binaryMiB: 32,
    bufferedMiB: 48
});

// Whole input, one task call
const pixels = await pool.run(invert, new Uint8Array(24 * 1024 ** 2));

// Independent chunks, one task call per pull
const body = pool.stream(invert, Bun.file('pixels.raw').stream());
const response = new Response(body);`;

const bindingCall = `const allowed: boolean = await pool.run(nativeSum, {
    values: new Uint16Array([20, 22]),
    min: 42,
    enabled: true
});`;

const workspaceCommands = `bun run absolute-compute init src/backend/tasks/images --workspace
bun run absolute-compute init src/backend/tasks/analytics --workspace
cargo add --manifest-path src/backend/tasks/Cargo.toml itertools`;

const workspaceExample = `use absolute_compute::task;

#[task]
pub fn sum(values: &[i32]) -> f64 {
    compute_shared::total(values) as f64
}`;

const cargoCommands = `bun run absolute-compute init src/backend/distinctSum --cargo
cargo add --manifest-path src/backend/distinctSum.rust/Cargo.toml itertools`;

const nativeTask = `// src/backend/compute.ts
import { bindTask, createPool } from '@absolutejs/compute';
import nativeSum from './nativeSum';

const pool = createPool({
    isolation: 'process',
    metrics: true,
    maxWorkers: 1,
    maxPending: 8,
    timeoutMs: 5000
});
export const sum = bindTask(pool, nativeSum);
const result: number = await sum.run(new Int32Array([40, 2]));
// Call pool.close() during server shutdown.`;

const limitedPool = `import { createPool } from '@absolutejs/compute';

const parent = process.env.COMPUTE_CGROUP_PARENT;
if (!parent) throw Error('Set COMPUTE_CGROUP_PARENT');

const pool = createPool({
    isolation: 'process',
    metrics: true,
    maxWorkers: 2,
    processLimits: { parent, memoryMiB: 384, cpuPercent: 100, maxTasks: 64 }
});`;

const compileOutputText = compileOutput.replace('$ absolute compile\n\n', '');

const tocItems: TocItem[] = [
	{ href: '#compiling', label: 'Compiling Your App' },
	{ href: '#bun-compiler', label: 'Bun 1.5 and AOT' },
	{ href: '#private-maps', label: 'Private Dependency Maps' },
	{ href: '#running', label: 'Running the Binary' },
	{ href: '#whats-embedded', label: "What's Embedded" },
	{ href: '#runtime-contract', label: 'Runtime Contract' },
	{ href: '#runtime-files', label: 'Runtime Files' },
	{ href: '#native-compute', label: 'Native Compute Tasks' },
	{ href: '#worker-limits', label: 'Linux Worker Limits' },
	{ href: '#caveats', label: 'Caveats' },
	{ href: '#cli-options', label: 'CLI Options' },
	{ href: '#package-scripts', label: 'Package Scripts' }
];

const RuntimeContractList = () => (
	<ul style={listStyle}>
		<li style={listItemStyle}>
			<strong style={strongStyle}>Pre-rendered pages</strong> ship inside
			the executable. In the compiler preview, mount the plugin returned
			by <code>prepare()</code> with <code>.use(absolutejs)</code>. The
			first page request initializes the application. The page handler
			checks guards, selects the visitor’s locale and streams dynamic
			slots as they resolve.
		</li>
		<li style={listItemStyle}>
			<strong style={strongStyle}>Form submissions and route data</strong>{' '}
			reach the route even when its HTML was pre-rendered. Revalidation
			updates the stored page. Keep the page directory writable when you
			use this feature. Public assets can still load directly from the
			executable.
		</li>
		<li style={listItemStyle}>
			<strong style={strongStyle}>Environment vars</strong> come from the
			process running the executable. Read them in a handler if you need
			the current value on each request.
		</li>
		<li style={listItemStyle}>
			<strong style={strongStyle}>Concurrent builds</strong> or compiles
			targeting the same output directory are serialized so they cannot
			corrupt each other's output.
		</li>
	</ul>
);

const CompileCaveatsList = () => (
	<ul style={listStyle}>
		<li style={listItemStyle}>
			The final executable is intended to run without your source tree or{' '}
			<code>node_modules</code>, but it still needs whatever external
			services your app uses, such as databases, queues, object storage,
			or third-party APIs.
		</li>
		<li style={listItemStyle}>
			Compile embeds static assets and supported runtime file references.
			It does not snapshot arbitrary runtime directories or user-generated
			data.
		</li>
		<li style={listItemStyle}>
			The last build or compile that targets an output directory owns that
			directory. Workspace projects should use separate{' '}
			<code>buildDirectory</code> values unless they intentionally want
			last-write-wins output.
		</li>
	</ul>
);

export const CompileView = ({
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
					<h1 id="compile" style={h1Style(isMobileOrTablet)}>
						Compile
					</h1>
					<p style={paragraphLargeStyle}>
						Ship the server, Bun runtime and browser assets in one
						executable for your deployment target.
					</p>
				</animated.div>

				<section style={sectionStyle}>
					<AnchorHeading
						id="compiling"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Compiling Your App
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Run <code>absolute compile</code> from the project root.
						It builds client assets, prerenders eligible pages and
						bundles the production server with Bun. Dynamic routes
						still run on the server when requests arrive.
					</p>
					<PrismPlus
						codeString={compileCommand}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<TerminalFrame
						command="absolute compile"
						output={compileOutputText}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="bun-compiler"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Bun 1.5 and AOT
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						<code>absolute compile</code> uses Bun’s standalone
						bundler. Its embedded runtime executes the server
						JavaScript with just-in-time compilation (JIT).
						Upgrading Bun alone keeps this behavior. Browser code
						still runs in the browser, including hydration and
						client navigation.
					</p>
					<p style={paragraphSpacedStyle}>
						Bun 1.5 also provides <code>bun compile</code> for
						ahead-of-time compilation (AOT). Full-site AOT in
						AbsoluteJS is experimental. Running Bun directly on a
						server entry skips the AbsoluteJS asset pipeline,
						prerendering and native task packaging.
					</p>
					<p style={paragraphSpacedStyle}>
						On the experimental AbsoluteJS branch,{' '}
						<code>
							absolute compile server.ts --aot --outfile ./site
						</code>{' '}
						builds two formats on the host platform. Run{' '}
						<code>./site</code> on its own. For shared deployment on
						Linux, ship <code>site.aot</code> and{' '}
						<code>site.aot.json</code> together. Browser scripts
						still run on the client.
					</p>
					<p style={paragraphSpacedStyle}>
						The experimental launcher sets{' '}
						<code>ABSOLUTE_LAUNCH_DIR</code> to the directory where
						the process started. Use that value to resolve relative
						settings paths. The server runs from the extracted
						runtime directory. Check <code>/__absolute/ready</code>{' '}
						before sending traffic. If initialization throws,
						runtime requests return 503 while embedded assets can
						still load. Check the server log, correct the settings
						and restart.
					</p>
					<p style={paragraphSpacedStyle}>
						Use literal imports such as{' '}
						<code>await import('./adapter')</code> to bundle lazy
						modules. Both AOT formats block external code by
						default. If you install trusted plugins after
						compilation, set{' '}
						<code>{'compile: { aotAllowCodeFromDisk: true }'}</code>{' '}
						before building. This enables disk loading across the
						whole program for dynamic imports,
						<code> require()</code> and workers. Verify plugins and
						their dependencies separately. The compiled manifest
						covers only the built artifacts.
					</p>
					<p style={paragraphSpacedStyle}>
						On the experimental branch with Elysia 2.0.0-rc.13, add{' '}
						<code>{'compile: { elysiaAot: true }'}</code> to your
						AbsoluteJS config to precompile route handlers in both
						AOT outputs. Export the Elysia app as{' '}
						<code>server</code>, <code>app</code> or the default
						export. JIT ignores this option.
					</p>
					<p style={paragraphSpacedStyle}>
						Route capture imports your server in an extra process
						with build credentials. Top-level code can perform real
						writes. Skip startup jobs when{' '}
						<code>process.env.ABSOLUTE_CAPTURE_ROUTES === '1'</code>
						, keeping route and hook registration consistent.
						Capture errors stop the build. Elysia can compile
						changed routes at runtime when it detects a mismatch.
					</p>
					<p style={paragraphSpacedStyle}>
						For repeated builds of a trusted, self-contained
						project, add{' '}
						<code>--aot-reuse-key ../local-aot.pem</code> to the
						experimental AOT command. Use a dedicated private
						Ed25519 key outside the project. Keep both outputs, the
						manifest and <code>site.aot.receipt.sig</code> together
						locally. The CLI regenerates assets and prerendered
						pages, then skips both Bun compilations if the signed
						inputs and outputs still match. Otherwise it rebuilds
						the pair. Changing rendered HTML or a native library
						triggers a rebuild. With <code>static.revalidate</code>,
						fresh page timestamps normally prevent reuse. Never ship
						the key or use this local receipt for release
						verification.
					</p>
					<p style={paragraphSpacedStyle}>
						Record the SHA-256 of <code>site.aot.json</code> in a
						trusted release record at build time. Supply that digest
						independently of the downloaded files. The manifest
						itself is unsigned. Keep releases and runtime binaries
						read-only.
					</p>
					<p style={paragraphSpacedStyle}>
						On the verified launch preview, run{' '}
						<code>
							absolute run-aot --manifest ./site.aot.json --sha256
							"$TRUSTED_MANIFEST_SHA256" --runtime
							/opt/bun/1.5.0/bun
						</code>
						. The launcher checks the platform, architecture,
						program and runtime hashes, Bun version, revision and
						native module ABI. Rebuild earlier preview pairs for
						manifest version 2. Running Bun directly bypasses
						verification.
					</p>
					<p style={paragraphSpacedStyle}>
						Health-check the new server before moving traffic. Keep
						the previous program, manifest, trusted digest and exact
						Bun binary together for rollback. A rejected launch
						exits without switching to JIT.
					</p>
					<p style={paragraphSpacedStyle}>
						For mixed-framework pages, use direct imports in the
						registry configured by <code>islands.registry</code>.
						The compiled islands preview bundles the server
						components for both JIT and AOT. Component modules load
						at startup, so keep request-specific work inside
						handlers. Test the copied executable without the source
						directory and check each island after its host
						rerenders.
					</p>
					<p style={paragraphSpacedStyle}>
						Standalone executables can still depend on host
						libraries. On Linux, inspect the executable and native
						addons with <code>readelf -d</code> and test on the
						target system. A matching Bun runtime does not guarantee
						the required system libraries are installed. In the Linux
						x64 preview, the Rust Compute fixture also needed{' '}
						<code>libgcc_s.so.1</code> in both AOT formats. Exercise
						a native task in your deployment health check.
					</p>
					<p style={paragraphSpacedStyle}>
						Keep the release and shared runtime read-only. Give
						the service a private, writable <code>TMPDIR</code>
						for cold extraction. If the working directory is
						read-only, point <code>ABSOLUTE_ASSET_ARCHIVE_DIR</code>{' '}
						at writable storage that survives upgrades. Keep the
						pre-rendered page store writable for revalidation.
						Test a dynamic request before routing traffic. The
						listener can accept connections before extraction
						finishes, and an unwritable temporary directory can
						cause a 503 on the first request.
					</p>
					<p style={paragraphSpacedStyle}>
						The preview keeps JIT as the default. Use{' '}
						<code>--jit</code> for an explicit fallback. Choose one
						mode per build and remove cross-compilation targets for
						AOT. Test dynamic routes, native tasks and hydration
						before adopting the preview. Released versions may lack
						these flags.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="private-maps"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Private Dependency Maps
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						The JIT preview can move external dependency source maps
						into a private archive to reduce first-launch
						extraction. Check <code>absolute compile --help</code>{' '}
						for support. Keep the default if a package reads its
						maps at runtime or a monitoring tool needs live
						TypeScript locations.
					</p>
					<p style={paragraphSpacedStyle}>
						Use a dedicated Ed25519 key and a new diagnostics
						directory under an existing private parent. Keep both
						outside the project and build output. Supply the trusted
						public key independently on the verification machine.
					</p>
					<PrismPlus
						codeString={`absolute compile server.ts --jit --outfile ./site --private-dependency-maps ../private/site-42 --signing-key ../keys/build.pem
absolute resolve-stack --binary ./site --diagnostics ../private/site-42 --public-key ../trusted/build.pub.pem`}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Verify the signature and both file hashes before
						deployment. Keep <code>dependency-maps.tar.gz</code>,{' '}
						<code>receipt.json</code> and <code>receipt.sig</code>{' '}
						together in restricted storage. The archive may contain
						source text and is unencrypted. Deploy only the verified
						executable.
					</p>
					<p style={paragraphSpacedStyle}>
						To resolve a captured stack offline, add{' '}
						<code>--stack error.txt</code> to the verification
						command. The resolver keeps each generated frame and
						appends the original location when it finds a matching
						sibling map under <code>node_modules</code>. Application
						and inline maps remain unchanged. AOT does not use this
						option.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="running"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Running the Binary
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Copy the executable to a machine matching the target OS,
						CPU architecture and system libraries. Supply runtime
						configuration and credentials there. You can run it
						without installing Bun, Node.js or{' '}
						<code>node_modules</code>.
					</p>
					<PrismPlus
						codeString={compileRun}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="whats-embedded"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						What's Embedded
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						The compiled binary includes everything your app needs
						to run:
					</p>
					<CompileEmbeddedGrid themeSprings={themeSprings} />
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="runtime-contract"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Runtime Contract
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						<code>absolute compile</code> uses the same production
						build pipeline as <code>absolute start</code>. It builds
						the app, bundles the production server, pre-renders
						eligible pages and embeds the runtime that handles page
						and API requests.
					</p>
					<RuntimeContractList />
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="runtime-files"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Runtime Files
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Compile can embed server-side files when the path is
						static enough to discover at compile time. These
						patterns are supported:
					</p>
					<PrismPlus
						codeString={compileRuntimeFiles}
						language="ts"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Fully dynamic file paths cannot be discovered safely.
						Keep user uploads, generated files, SQLite databases,
						and other mutable runtime data outside the executable
						and read them from a configured runtime path.
					</p>
					<PrismPlus
						codeString={compileDynamicFiles}
						language="ts"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="native-compute"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Native Compute Tasks
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						From <code>0.20.0-beta.506</code>, import a generated
						task into your server and run{' '}
						<code>absolute prepare</code> or{' '}
						<code>absolute compile</code>. AbsoluteJS builds the
						Rust library for the build host and packages it
						privately. Install rustc on that host. Ordinary
						TypeScript tasks need no Rust toolchain.
					</p>
					<PrismPlus
						codeString={nativeCommands}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						The CLI creates <code>nativeSum.ts</code> and{' '}
						<code>nativeSum.rs</code>. Commit both files.
					</p>
					<p style={paragraphSpacedStyle}>
						With AbsoluteJS 0.20.0-beta.507 and Compute 0.5.3 or
						later, keep backend HMR enabled.{' '}
						<code>absolute dev</code> builds the library on first
						use. Save <code>nativeSum.rs</code> to reload it without
						restarting Elysia. Active calls finish on the previous
						library. New scaffolds check the FFI symbols in a
						separate process. A failed build or check keeps the
						previous library available. If the first build fails,
						correct the source and save again.
					</p>
					<p style={paragraphSpacedStyle}>
						With Compute 0.11 and AbsoluteJS 0.20.0-beta.512 or
						later, put related Rust tasks in one directory. Install
						Rust with Cargo and run these commands from the app
						root.
					</p>
					<PrismPlus
						codeString={workspaceCommands}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Each task gets its own library and typed binding. Both
						tasks use the same dependencies and helpers. For
						example, <code>images.rs</code> calls a function from{' '}
						<code>shared.rs</code>.
					</p>
					<PrismPlus
						codeString={workspaceExample}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Commit Cargo.toml, Cargo.lock, shared.rs and the task
						files. Install JS dependencies before running Cargo. The
						Rust macro crate ships inside Compute. Dev rebuilds
						tasks after shared edits and reuses compiled
						dependencies. For named types, place{' '}
						<code>absolute_compute::bridge!();</code> before{' '}
						<code>include!("catalog.types.rs");</code> and use{' '}
						<code>#[task(Catalog)]</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						To check a generated task from Compute 0.7 through 0.10,
						run{' '}
						<code>
							bun run absolute-compute upgrade
							src/backend/tasks/total --check
						</code>
						. This exits nonzero if migration is needed or
						unsupported. Omit <code>--check</code> to upgrade.
						Single files join the workspace and existing Cargo
						projects keep their manifests. By default, upgrade
						replaces recognized bridges and resolves dependencies
						offline. Rerun it when the installed bridge version
						changes.
					</p>
					<p style={paragraphSpacedStyle}>
						With Compute 0.11.1, run{' '}
						<code>
							bun run absolute-compute upgrade
							src/backend/tasks/total --preserve
						</code>{' '}
						to keep a custom bridge or a hand-written binding and
						its Rust code. Edited generated bindings get a comment
						marking them as manually maintained. Verify the FFI
						declarations and test the task after migration. Local
						bridges keep their own implementation across package
						updates.
					</p>
					<p style={paragraphSpacedStyle}>
						Add <code>--fetch</code> if Cargo needs to download
						missing dependencies. Upgrade rejects changes to
						unrelated dependency pins. You can combine{' '}
						<code>--preserve</code> with either <code>--fetch</code>{' '}
						or the read-only <code>--check</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						For multiple Rust files or crate dependencies, install
						Cargo and use AbsoluteJS 0.20.0-beta.508 with Compute
						0.6.0 or later. Choose one source layout per task.
					</p>
					<PrismPlus
						codeString={cargoCommands}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						In <code>distinctSum.rust/src/lib.rs</code>, add{' '}
						<code>use itertools::Itertools;</code> and change{' '}
						<code>values.iter()</code> to{' '}
						<code>values.iter().unique()</code>. The same typed
						process pool now returns 42 for{' '}
						<code>[20, 20, 22]</code>. Commit{' '}
						<code>distinctSum.ts</code> and the Cargo project,
						including <code>Cargo.lock</code>. Only use trusted
						crates because build scripts run on the build host.
					</p>
					<p style={paragraphSpacedStyle}>
						Dev watches Rust, TOML and lockfile edits inside the
						task project, including nested path dependencies.
						Restart dev after changing external dependencies. Builds
						use <code>--locked</code> and fail if the lockfile is
						missing or stale. Use <code>cargo add</code> to update
						the manifest and lockfile together.
					</p>
					<p style={paragraphSpacedStyle}>
						Production builds detect the task’s{' '}
						<code>@absolutejs/compute/native</code> import and
						matching Rust source. They rebuild from source even if a
						previous local build exists in{' '}
						<code>nativeSum.native/</code>. For a prebuilt library,
						omit the matching Rust source from the build input. The
						generated task checks its binary format and CPU before
						loading it in a child process. Use a process pool even
						when Queue and HTTP share the task.
					</p>
					<PrismPlus
						codeString={nativeTask}
						language="ts"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						With Compute 0.7.0 and AbsoluteJS beta.509 or later,
						edit the <code>compute_task!</code> block in the Rust
						source to change the arguments and return type. For
						example, replace the sum with this predicate.
					</p>
					<PrismPlus
						codeString={bindingRust}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Generate the binding before typechecking. Commit the
						generated TypeScript unchanged and exclude it from
						formatting. The second command checks it without
						writing.
					</p>
					<PrismPlus
						codeString={bindingCommands}
						language="bash"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Pass one argument directly or several as a named object.
						The generated task exports <code>Input</code> and{' '}
						<code>Output</code>. Return the result from an Elysia
						route and Eden infers a boolean.
					</p>
					<PrismPlus
						codeString={bindingCall}
						language="ts"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						For direct scalar calls, use up to eight arguments. The
						first argument can instead be a borrowed numeric slice.
						Use booleans, fixed-width integers up to 64 bits or
						32-bit and 64-bit floats. Pass 64-bit integers as{' '}
						<code>bigint</code> and encode them explicitly for JSON.
						Dev refreshes the binding after a successful rebuild.
						Prepare and compile reject stale generated bindings.
						Manual bindings stay under your control.
					</p>
					<p style={paragraphSpacedStyle}>
						With Compute 0.8 and AbsoluteJS beta.510 or later, you
						can also return a named Rust struct. Start with a new
						scaffold, replace the final macro block with this
						example and run the binding command again. Older
						scaffolds keep their original macro.
					</p>
					<PrismPlus
						codeString={structuredTask}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Pass{' '}
						<code>
							{
								'pool.run(nativeSum, { name: "demo", data: new Uint8Array([42]) })'
							}
						</code>
						. TypeScript infers a string name, numeric size and a
						<code> Uint8Array</code> preview. Declare nested structs
						in the same block. Use <code>{'Option<T>'}</code> for
						nullable values. Numeric vectors use typed arrays and
						other vectors use arrays.
					</p>
					<p style={paragraphSpacedStyle}>
						By default, binary requests and replies allow 16 MiB
						each, including the request signature. Lists of
						nonnumeric values share a limit of 65,536 entries per
						direction. The worker copies the result and releases
						Rust storage before decoding. Allow extra memory for the
						task itself and convert binary data explicitly for JSON.
					</p>
					<p style={paragraphSpacedStyle}>
						<strong>Reusable Rust types and typed errors</strong>{' '}
						are available with Compute 0.10 and AbsoluteJS beta.511.
						Run{' '}
						<code>
							bun run absolute-compute init src/backend/lookup
						</code>{' '}
						with a fresh scaffold. Save the following declarations
						as <code>src/backend/catalog.types.rs</code>. Put
						structs before enums.
					</p>
					<PrismPlus
						codeString={catalogTypes}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Replace the final task block in <code>lookup.rs</code>{' '}
						with this example. A second task can include the same
						file. In a sibling Cargo task’s <code>src/lib.rs</code>,
						the path is <code>../../catalog.types.rs</code>. Dev
						watches sibling <code>*.types.rs</code> files.
					</p>
					<PrismPlus
						codeString={lookupRust}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Run{' '}
						<code>
							bun run absolute-compute bind src/backend/lookup
						</code>
						, import the default task as <code>lookup</code> and
						call it from your process pool. After editing the shared
						declaration, regenerate every consuming task. Commit the
						shared Rust file and the generated bindings.
					</p>
					<PrismPlus
						codeString={lookupCall}
						language="ts"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Return the result from an Elysia route to let Eden
						narrow it using <code>ok</code>. Rust <code>Err</code>{' '}
						resolves normally, so a Queue handler decides whether to
						retry. A timeout or a worker crash still rejects. Each
						enum variant has a <code>kind</code> and can carry one
						payload in <code>value</code>. Use a named struct or a
						tuple for multiple fields. Tuples support one to eight
						elements and Rust unit maps to <code>null</code>.
					</p>
					<p style={paragraphSpacedStyle}>
						<strong>Large buffers and streams</strong> work with
						Compute 0.9 process pools. For Rust, run{' '}
						<code>
							bun run absolute-compute init src/backend/invert
						</code>{' '}
						with the new version, replace the final block with this
						example and run{' '}
						<code>
							bun run absolute-compute bind src/backend/invert
						</code>
						. Older scaffolds only accept the original request
						format.
					</p>
					<PrismPlus
						codeString={binaryRust}
						language="rust"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<PrismPlus
						codeString={binaryCall}
						language="ts"
						showLineNumbers={false}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Use <code>binaryMiB</code> for tasks taking and
						returning a single private <code>Uint8Array</code>. Each
						direction allows 1 to 64 MiB. Set the budget on the
						pool, <code>bindTask</code> or a single call. The pool
						setting caps overrides. Inputs across active and queued
						binary calls share <code>bufferedMiB</code>, default 64.
						Excess work fails with <code>OVERLOADED</code>. Allow
						additional memory for copies, native allocations and
						replies.
					</p>
					<p style={paragraphSpacedStyle}>
						Use <code>stream</code> only when arbitrary chunk
						boundaries preserve the result. It runs one independent
						call per chunk in order, waiting for demand. Use a whole
						call for an image codec that needs the entire file.
						Streams have no total size limit. Each source chunk and
						output must fit <code>binaryMiB</code>, defaulting to
						the pool setting or 1. <code>chunkBytes</code> splits
						inputs into smaller calls and defaults to 1 MiB. Pass a
						signal for an overall deadline. Cancelling the response
						cancels the source and active job.
					</p>
					<p style={paragraphSpacedStyle}>
						<strong>Linux shared memory</strong> is optional in
						Compute 0.10. Set <code>sharedMemory: true</code> on a
						process pool with <code>binaryMiB</code>. On Linux x64
						and arm64, transfers over 1 MiB can use an anonymous
						file in <code>/dev/shm</code>. The worker receives
						private bytes. Compute releases shared pages after each
						read and falls back to IPC if space runs out.
					</p>
					<p style={paragraphSpacedStyle}>
						Budget up to one extra payload per busy worker. In a
						local 24 MiB Rust{' '}
						<a href="https://github.com/absolutejs/compute/blob/main/benchmarks/binary.md">
							benchmark
						</a>
						, shared memory reduced median latency from 520 ms to
						269 ms. Streaming used the least memory. With metrics
						enabled, check{' '}
						<code>pool.metrics().processes?.[0]?.sharedMemory</code>{' '}
						for bytes sent and received through shared memory.
					</p>
					<p style={paragraphSpacedStyle}>
						With Compute 0.5.2 or later, read{' '}
						<code>pool.metrics().processes</code> for CPU time,
						resident memory, sample age and unexpected exits by
						worker slot. Register{' '}
						<code>computeCollector(pool.metrics)</code> with Metrics
						0.6.2 or later to see the same data in the authenticated
						dashboard. Linux with procfs, macOS and Windows can
						sample a child during synchronous native work. If access
						is restricted, check the sample age. A restart counts a
						replacement after an unexpected exit. Timeouts and idle
						shutdowns are excluded.
					</p>
					<p style={paragraphSpacedStyle}>
						For a manual build, pass <code>--target</code> with a
						Rust target triple to both <code>build</code> and{' '}
						<code>check</code> when cross-compiling. Install the
						matching SDK and linker. Build for the target operating
						system, architecture and ABI. Use only regular{' '}
						<code>.node</code>, <code>.so</code>, versioned{' '}
						<code>.so.1</code>, <code>.dylib</code> or{' '}
						<code>.dll</code> files. Keep source files and symlinks
						outside this directory. On Linux, use{' '}
						<code>$ORIGIN</code> to locate adjacent dependencies.
					</p>
					<p style={paragraphSpacedStyle}>
						Deploy the entire prepared output, including{' '}
						<code>.absolute-compute/server</code> and{' '}
						<code>absolute-runtime.json</code>, or copy the
						standalone executable. Prebuilt servers and compiled
						apps verify the library digests at startup. Sign the
						release and restrict write access to the runtime
						directory. If a child crashes, the active call can fail
						with <code>EXIT</code> or <code>TIMEOUT</code>. Compute
						replaces the child when work is pending. It never
						retries the failed call automatically.
					</p>
					<p style={paragraphSpacedStyle}>
						For an existing addon, wrap the handler in{' '}
						<code>processOnly</code> from{' '}
						<code>@absolutejs/compute</code> and move the native
						import or <code>dlopen</code> inside it. Top-level
						initialization still runs in the server. Thread pools
						share the server process. Child processes inherit its
						privileges, so load only trusted libraries.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="worker-limits"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Linux Worker Limits
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Use <code>processLimits</code> for a hard budget shared
						by a pool’s children and their descendants. The
						top-level <code>memoryMiB</code> option estimates worker
						capacity. The nested value caps memory charged by Linux
						and disables swap. CPU bandwidth of 100 allows one core
						on average. The task limit includes runtime threads.
					</p>
					<PrismPlus
						codeString={limitedPool}
						language="ts"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
					<p style={paragraphSpacedStyle}>
						Provide an absolute path to a delegated Linux cgroup v2
						directory. Keep the server in a separate child directory
						and enable the requested controllers in the parent’s{' '}
						<code>cgroup.subtree_control</code>. Compute creates a
						private group for each pool and verifies worker
						membership before dispatch. Each cluster replica has its
						own budget. Setup fails on unsupported hosts or when
						controls are unavailable.
					</p>
					<p style={paragraphSpacedStyle}>
						Check <code>pool.metrics().processGroup</code> for
						charged memory, task counts, CPU throttling,
						out-of-memory kills and rejected OS tasks. A killed
						worker can reject its current call with{' '}
						<code>EXIT</code>. Compute starts a replacement when
						needed. Drain Queue, stop child subprocesses and await{' '}
						<code>pool.close()</code> on shutdown.
					</p>
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="caveats"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Caveats
					</AnchorHeading>
					<CompileCaveatsList />
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="cli-options"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						CLI Options
					</AnchorHeading>
					<CompileCliOptions themeSprings={themeSprings} />
				</section>

				<section style={sectionStyle}>
					<AnchorHeading
						id="package-scripts"
						level="h2"
						style={gradientHeadingStyle(themeSprings)}
						themeSprings={themeSprings}
					>
						Package Scripts
					</AnchorHeading>
					<p style={paragraphSpacedStyle}>
						Add these scripts to your <code>package.json</code> for
						easy access:
					</p>
					<PrismPlus
						codeString={compilePackageJson}
						language="json"
						showLineNumbers={true}
						themeSprings={themeSprings}
					/>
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
