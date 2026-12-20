import { PackageDocData } from '../../../../types/packageDocs';

export const commercePackageData: PackageDocData = {
	adapterGroups: [
		{
			description:
				'Provider implementations live in the commerce-adapters monorepo (Apache-2.0) and implement the contracts exported by the host package.',
			heading: 'Commerce Adapters',
			items: [
				{
					description:
						'CustomCat print-on-demand fulfillment adapter for @absolutejs/commerce',
					name: '@absolutejs/commerce-customcat',
					version: '0.6.20-beta.9'
				},
				{
					description:
						'EasyPost shipping adapter for @absolutejs/commerce',
					name: '@absolutejs/commerce-easypost',
					version: '0.19.19-beta.6'
				},
				{
					description:
						'Resend transactional-email adapter for @absolutejs/commerce',
					name: '@absolutejs/commerce-resend',
					version: '0.19.19-beta.6'
				},
				{
					description:
						'Stripe payment + checkout adapter for @absolutejs/commerce',
					name: '@absolutejs/commerce-stripe',
					version: '0.25.1-beta.26'
				}
			]
		}
	],
	category: 'Commerce & Growth',
	description:
		'Provider-agnostic commerce primitives for multi-store catalogs, storefront merchandising, trusted server-side cart resolution, payments, fulfillment, order aftercare, decoration previews, and production packets. The host package owns the domain logic and adapter contracts; CustomCat, EasyPost, Resend, and Stripe integrations live in the commerce-adapters monorepo.',
	features: [
		{
			description:
				'Canonical supplier products and variants stay separate from tenant-specific listings, collections, pricing, artwork, customization rules, and publication state.',
			title: 'Multi-store catalogs'
		},
		{
			description:
				'The server resolves browser cart identities against ready storefront projections, rechecks policy and availability, and calculates canonical pricing before checkout.',
			title: 'Trusted checkout boundary'
		},
		{
			description:
				'Tenant-fenced provider installations, idempotent checkout intents, signed and deduplicated webhooks, durable receipts, refunds, and quarantine-safe retries.',
			title: 'Payments and evidence'
		},
		{
			description:
				'Leased fulfillment jobs, provider reconciliation, guest-safe order access, lifecycle notifications, cancellation coordination, and return or dispute cases.',
			title: 'Fulfillment and aftercare'
		},
		{
			description:
				'Product-photo and optional 3D decoration previews share placement geometry with production specifications and printable work orders.',
			title: 'Decoration and production'
		}
	],
	installCommand: 'bun add @absolutejs/commerce',
	links: [
		{
			href: 'https://www.npmjs.com/package/@absolutejs/commerce',
			label: 'npm'
		},
		{
			href: 'https://github.com/absolutejs/commerce',
			label: 'GitHub'
		}
	],
	name: 'Commerce',
	notes: [
		{
			body: 'Create commerce_membership_actions with its account index from commerceDrizzleSchema. Stop older membership workers before enabling self-service. Resolve the verified customer, merchant, installation and current plan from the server session on every request. Authorize writes, protect against CSRF, and resolve allowed prices and credits through a trusted catalog.',
			title: 'Set up authenticated self-service',
			variant: 'info'
		},
		{
			body: 'Show the exact previewPlan result and recurring maximum separately. Pass the approved quote to approvePlan. For an upgrade, an operator reviews getMembershipUpgradeApproval and calls authorizeMembershipUpgrade within the original five minutes. Customers can withdrawUpgrade before submission. Downgrades take effect after verified renewal. Use approveRenewal with the summary version, maximum and currency for unprocessed periods only.',
			title: 'Collect and verify customer approval',
			variant: 'info'
		},
		{
			body: 'Check summary().cancellationReview. Explain unresolved payments and pending plan changes and route conflicts to support. With no conflict, call cancellation with the current version and mode period_end or resume. For mode now, explain the immediate loss of access and require confirmNoRefund. Use retryPending with the original action ID after an interrupted write.',
			title: 'Handle cancellations and retries',
			variant: 'info'
		},
		{
			body: 'For Commerce beta.82 and Commerce Stripe beta.26, stop old writers, create commerce_renewal_workers, add renewal_guard to membership accounts and operator to changes (both nullable JSONB), then create commerce_membership_collections with both unique indexes. Resolve pending changes and unpaid invoices and discard old quotes. Record explicit recurring approval in minor units and lowercase currency separately from the upfront charge. Pass renewal to bindMembership and every plan target. Call enrollMembershipRenewals for each existing membership and verify the Stripe draft hold.',
			title: 'Migrate before accepting renewals',
			variant: 'info'
		},
		{
			body: 'Use createMembershipRenewalWorker with createWakeScheduler from @absolutejs/queue, or schedule runRenewalSweep per merchant every minute. Each sweep saves progress and recovers expired leases. It checks the whole invoice before and after finalization and releases only approved invoices for collection. For an exception, pass the exact reviewed snapshot, operator ID, reason and server authorization to processMembershipRenewal. The adapter initiates the first approved payment and Stripe manages retries. Review older open and unattempted invoices before cutover. Keep initial checkout under separate controls.',
			title: 'Check every renewal before collection',
			variant: 'info'
		},
		{
			body: 'An immediate upgrade requires at least 24 hours before renewal. Pass an authorized operator with a reason as the fifth argument to confirmMembershipChange. The adapter lifts the hold for one quote and restores it immediately. The worker recovers expired windows after a crash. Alert on stalled workers and manually restore the hold if recovery is unavailable.',
			title: 'Monitor upgrade windows',
			variant: 'info'
		},
		{
			body: 'Commerce beta.82 and Stripe beta.26 use one membership per subscription. Configure membershipItems on the server with the membership item ID and every add-on name, item ID, price ID and quantity. Use distinct fixed prices on the same billing cycle. Preserve the complete quote including itemKey. Refresh old previews and review in-flight schedules before switching workers.',
			title: 'Map the plan and its add-ons',
			variant: 'info'
		},
		{
			body: 'An upgrade needs an exact verified invoice. Stripe can include discounts directly in prorations. A fully discounted upgrade changes access without granting new credits. At downgrade renewal, compare the whole invoice including tax and add-ons with the approved ceiling. Lower totals qualify. Higher totals require an authorized exception before release. Paid add-ons alone never earn membership credits.',
			title: 'Review tax and discount changes',
			variant: 'info'
		},
		{
			body: 'Before running beta.78, migrate commerce_membership_changes and its unique index. Use Commerce Stripe beta.26 and Billing 0.22 with beta.82. Resolve the plan and allowance from a trusted catalog. Show the amount, currency, effective time and expiry from previewMembershipChange. Use confirmMembershipChange with the approved quote within five minutes. A submission reference alone never grants access. Reconcile signed events and use the returned planId for later reads.',
			title: 'Confirm a plan change',
			variant: 'info'
		},
		{
			body: 'An upgrade needs a matching paid proration. Going from 100 to 151 halfway through adds 25 credits and preserves reservations. A downgrade starts at verified paid renewal. Failed payment keeps the prior plan through configured grace without fresh credits. After a timeout use reviewMembershipChange with the original change ID and live Stripe reader. Check auditMemberships evidence with absolute doctor --commerce and review conflicts privately.',
			title: 'Keep the same ledger through plan changes',
			variant: 'info'
		},
		{
			body: 'Beta.77 replaces email status writes with bindMembership and reconcileMembership. Install the account and invoice tables with unique indexes. Explicitly assign archived records to a verified customer, merchant, installation and plan. Verify current provider customer and price before granting access. Trials and fully discounted invoices grant time only. Failed renewals retain access through the paid period plus optional grace. Billing 0.21 grants expire at paid-through or immediate cancellation. Block period spending while creditPending and retry syncMembershipCredit.',
			title: 'Migrate memberships before enabling renewals',
			variant: 'info'
		},
		{
			body: 'Beta.76 adds a nullable dispute JSON column to storefront cases. Pause workers and reconcile historical outcomes before resuming. Open disputes pause refunds, cancellations, exchanges and new fulfillment. Configure readDispute on the original installation and use reviewDispute to confirm net losses or late wins. Stripe adapter beta.19 supports live lookups. Check auditDisputes and evidence deadlines. A confirmed loss allows inspected refunds within remaining funds and keeps fulfillment and exchanges paused.',
			title: 'Review chargebacks and late wins',
			variant: 'info'
		},
		{
			body: 'Beta.75 requires original line indexes and quantities for returns and exchanges. Pause workers, migrate case columns and indexes, and assign legacy claims before reopening. Record receipt and a restock decision for every line with inspectReturn. A refund can cover at most the discounted claim value. Use approveExchange with a trusted storefront, then completeExchange with a unique fulfillment reference. Verify upgrades through readExchangePayment and deliver downgrade gift cards privately.',
			title: 'Inspect returns and settle exchanges',
			variant: 'info'
		},
		{
			body: 'Beta.73 replaces email-based loyalty helpers. Stop old writers, migrate the account and journal tables and checkout snapshot, then use assignLoyalty with verified customer IDs, merchants and currencies. Pass server-controlled rates separately to checkout. Discounted spend includes captured gift card credit. The first positive settled purchase can reward one referrer. Redeem points with redeemLoyalty. Confirmed refunds reverse points and pause redemption for manual review if a balance falls short.',
			title: 'Migrate loyalty and referral rewards',
			variant: 'info'
		},
		{
			body: 'Beta.72 changes the gift card APIs. Migrate the ledger, holds and refund actions before upgrading workers. Assign existing balances to an owner and currency with assignGiftCard. Checkout applies one gift card after discounts. Partial refunds return provider funds first and restore the remainder to the original card.',
			title: 'Migrate gift cards and store credit',
			variant: 'info'
		},
		{
			body: 'Apply the beta.71 discount migration and assign existing codes to a merchant and currency. Pass one discountCode to createStorefrontPaymentService().checkout. The checkout hold ends at code expiry or the inventory hold deadline, whichever comes first. Check discount_review orders before fulfillment. A refund keeps a redeemed use counted.',
			title: 'Reserve a discount',
			variant: 'info'
		},
		{
			body: 'Before beta.70, drain old checkout sessions and migrate commerceInventoryReservations with both indexes. Use createStorefrontPaymentService().checkout for deny variants. The default hold lasts 30 minutes. A paid order without enough stock waits in inventory_review until an operator verifies payment and retries after restocking or issues a refund. Run absolute doctor --commerce --production with Doctor 0.37 to check configuration.',
			title: 'Migrate counted inventory',
			variant: 'info'
		},
		{
			body: 'Run absolute doctor --commerce with Doctor 0.15 or AbsoluteJS beta.531. Doctor checks direct Stripe, EasyPost and Resend calls and the payment input to createStorefrontCheckout. Stripe accepts webhookSecret or a nonempty webhookSecrets list for rotation. Dynamic values still require runtime verification.',
			title: 'Check provider wiring',
			variant: 'info'
		},
		{
			body: 'With the 0.1.1 barcode and printer packages, run absolute doctor --commerce-barcodes. Without a transport, browser and ZPL adapters accept labels for manual printing. The printer field on a print request names a destination. Doctor checks the adapter factory separately.',
			title: 'Check label printers',
			variant: 'info'
		},
		{
			body: 'Commerce is still beta. Its catalog, checkout, payments, fulfillment, order, aftercare, evidence, and decoration surfaces are shipping together and may continue to evolve before a stable release.',
			title: 'Beta surface',
			variant: 'warning'
		},
		{
			body: 'Commerce defines the payment, shipping and email contracts. Install only the adapters your application uses.',
			title: 'Host + adapters pattern',
			variant: 'info'
		}
	],
	npmName: '@absolutejs/commerce',
	samples: [
		{
			code: `import { createMembershipSelfService } from '@absolutejs/commerce/drizzle';

const membership = createMembershipSelfService(db, {
  identify: () => verifiedMembershipScope(session),
  resolve: resolveInstallationServices,
  catalog: resolveAllowedTarget
});
const summary = await membership.summary();`,
			description:
				'Create the service on the server using your authenticated session, installation services and catalog. Expose only customer operations through authenticated routes.',
			heading: 'Membership self-service',
			language: 'typescript'
		},
		{
			code: `import { mountMembershipCard, takeMembershipCardReturn }
  from '@absolutejs/commerce-stripe/element';

const returned = takeMembershipCardReturn();
if (returned) await api.finishCard(returned);

// Run after the customer consents to future subscription charges.
const setup = await api.beginCard({ version: summary.version, consent: true });
const card = mountMembershipCard({
  stripe, container, setup, returnUrl: '/account/billing',
  finish: actionId => api.finishCard(actionId)
});
// Await card.submit() on submit and call card.destroy() on unmount.`,
			description:
				'Use Stripe.js with the matching installation and a same-origin HTTPS return page. Call your authenticated API and reject unsuccessful responses. Strip return parameters before analytics. Keep secrets out of storage, logs and caches. Only this subscription changes. Stripe handles retries.',
			heading: 'Embed the Stripe Payment Element',
			language: 'typescript'
		},
		{
			code: `import type { ShippingProvider } from '@absolutejs/commerce';
import { createEasyPostProvider } from '@absolutejs/commerce-easypost';

const shipping: ShippingProvider = createEasyPostProvider({
	apiKey: process.env.EASYPOST_API_KEY ?? ''
});

const label = await shipping.buyCheapestLabel({ from, to, parcel });
// → { trackingNumber, labelUrl, carrier, service, amount, … }`,
			description:
				'Program against the ShippingProvider contract and plug in a carrier adapter — the shop code never knows which carrier account is behind it.',
			heading: 'Quick Start',
			language: 'typescript'
		}
	],
	status: 'beta',
	tagline:
		'Provider-agnostic catalogs, checkout, payments, fulfillment, and aftercare with CustomCat, EasyPost, Resend, and Stripe adapters.',
	version: '0.40.1-beta.82'
};
