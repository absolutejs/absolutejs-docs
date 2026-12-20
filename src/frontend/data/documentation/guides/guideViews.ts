import { createGuideView } from '../../../components/documentation/GuideView';
import { assetImportsGuide } from './assetImportsGuide';
import { cachingGuide } from './cachingGuide';
import { deferredIslandsGuide } from './deferredIslandsGuide';
import { islandSlotsGuide } from './islandSlotsGuide';
import { islandsVsServerComponentsGuide } from './islandsVsServerComponentsGuide';
import { livePagesGuide } from './livePagesGuide';
import { mdxGuide } from './mdxGuide';
import { nextjsMigrationGuide } from './nextjsMigrationGuide';
import { pageBudgetsGuide } from './pageBudgetsGuide';
import { partialPrerenderingGuide } from './partialPrerenderingGuide';
import { serverOnlyContentGuide } from './serverOnlyContentGuide';
import { thirdPartyScriptsGuide } from './thirdPartyScriptsGuide';
import { typedLinksGuide } from './typedLinksGuide';

const defineGuideViews = <T>(views: T) => views;

export const guideViews = defineGuideViews({
	'asset-imports': createGuideView(assetImportsGuide),
	caching: createGuideView(cachingGuide),
	'deferred-islands': createGuideView(deferredIslandsGuide),
	'island-slots': createGuideView(islandSlotsGuide),
	'islands-vs-server-components': createGuideView(
		islandsVsServerComponentsGuide
	),
	'live-pages': createGuideView(livePagesGuide),
	mdx: createGuideView(mdxGuide),
	'nextjs-migration': createGuideView(nextjsMigrationGuide),
	'page-budgets': createGuideView(pageBudgetsGuide),
	'partial-prerendering': createGuideView(partialPrerenderingGuide),
	'server-only-content': createGuideView(serverOnlyContentGuide),
	'third-party-scripts': createGuideView(thirdPartyScriptsGuide),
	'typed-links': createGuideView(typedLinksGuide)
});
