import { createGuideView } from '../../../components/documentation/GuideView';
import { angularLocalizeGuide } from './angularLocalizeGuide';
import { assetImportsGuide } from './assetImportsGuide';
import { behindAProxyGuide } from './behindAProxyGuide';
import { buildPerformanceGuide } from './buildPerformanceGuide';
import { cachingGuide } from './cachingGuide';
import {
	benchGuide,
	contentAndLinksGuide,
	i18nCliGuide,
	testAndProofGuide,
	testingHelpersGuide,
	upgradeGuide,
	vendorPrefixesGuide
} from './cliQualityGuides';
import { compressionGuide } from './compressionGuide';
import { deferredIslandsGuide } from './deferredIslandsGuide';
import { healthAndShutdownGuide } from './healthAndShutdownGuide';
import { islandSlotsGuide } from './islandSlotsGuide';
import { islandsVsServerComponentsGuide } from './islandsVsServerComponentsGuide';
import { livePagesGuide } from './livePagesGuide';
import { loadingDataGuide } from './loadingDataGuide';
import { logsAndTracingGuide } from './logsAndTracingGuide';
import { mdxGuide } from './mdxGuide';
import { nextjsMigrationGuide } from './nextjsMigrationGuide';
import { pageBudgetsGuide } from './pageBudgetsGuide';
import { partialPrerenderingGuide } from './partialPrerenderingGuide';
import { reactDataRouterGuide } from './reactDataRouterGuide';
import { serverClientBoundaryGuide } from './serverClientBoundaryGuide';
import { serverOnlyContentGuide } from './serverOnlyContentGuide';
import { thirdPartyScriptsGuide } from './thirdPartyScriptsGuide';
import { typedEnvGuide } from './typedEnvGuide';
import { typedLinksGuide } from './typedLinksGuide';
import { vueStateAndParamsGuide } from './vueStateAndParamsGuide';

const defineGuideViews = <T>(views: T) => views;

export const guideViews = defineGuideViews({
	'angular-localize': createGuideView(angularLocalizeGuide),
	'asset-imports': createGuideView(assetImportsGuide),
	'behind-a-proxy': createGuideView(behindAProxyGuide),
	bench: createGuideView(benchGuide),
	'build-performance': createGuideView(buildPerformanceGuide),
	caching: createGuideView(cachingGuide),
	compression: createGuideView(compressionGuide),
	'content-and-links': createGuideView(contentAndLinksGuide),
	'deferred-islands': createGuideView(deferredIslandsGuide),
	'health-and-shutdown': createGuideView(healthAndShutdownGuide),
	'i18n-cli': createGuideView(i18nCliGuide),
	'island-slots': createGuideView(islandSlotsGuide),
	'islands-vs-server-components': createGuideView(
		islandsVsServerComponentsGuide
	),
	'live-pages': createGuideView(livePagesGuide),
	'loading-data': createGuideView(loadingDataGuide),
	'logs-and-tracing': createGuideView(logsAndTracingGuide),
	mdx: createGuideView(mdxGuide),
	'nextjs-migration': createGuideView(nextjsMigrationGuide),
	'page-budgets': createGuideView(pageBudgetsGuide),
	'partial-prerendering': createGuideView(partialPrerenderingGuide),
	'react-data-router': createGuideView(reactDataRouterGuide),
	'server-client-boundary': createGuideView(serverClientBoundaryGuide),
	'server-only-content': createGuideView(serverOnlyContentGuide),
	'test-and-proof': createGuideView(testAndProofGuide),
	testing: createGuideView(testingHelpersGuide),
	'third-party-scripts': createGuideView(thirdPartyScriptsGuide),
	'typed-env': createGuideView(typedEnvGuide),
	'typed-links': createGuideView(typedLinksGuide),
	upgrade: createGuideView(upgradeGuide),
	'vendor-prefixes': createGuideView(vendorPrefixesGuide),
	'vue-state-and-params': createGuideView(vueStateAndParamsGuide)
});
