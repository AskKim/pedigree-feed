/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Feed & Biosecurity Ledger Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-feed`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-feed',
  version: '0.1.0-alpha.6',
  moduleId: 'feed',
  kind: 'route-cluster',
  title: 'Feed & Biosecurity Ledger Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@app/ports/feedTagOcr",
  "@domain/inputSanitization",
  "@domain/models"
]),
  sourceFileCount: 16,
  sourceFiles: Object.freeze([
  "src/components/FeedLedgerScreen.tsx",
  "src/components/feed-ledger/FeedLedgerAllocationsTab.tsx",
  "src/components/feed-ledger/FeedLedgerBatchModal.tsx",
  "src/components/feed-ledger/FeedLedgerBiosecurityTab.tsx",
  "src/components/feed-ledger/FeedLedgerHeader.tsx",
  "src/components/feed-ledger/FeedLedgerInventoryTab.tsx",
  "src/components/feed-ledger/FeedLedgerTagPhotoLightbox.tsx",
  "src/components/feed-ledger/FeedRecallExposureModal.tsx",
  "src/components/feed-ledger/feedLedgerDerived.ts",
  "src/components/feed-ledger/feedLedgerTypes.ts",
  "src/components/feed-ledger/useFeedLedgerBindings.tsx",
  "src/components/routes/feed.tsx",
  "src/components/speciesDashboard/SpeciesFeedBlock.tsx",
  "src/domain/feedInventory.ts",
  "src/domain/feedManufacturerDirectory.ts",
  "src/domain/feedRecallImpact.ts"
]),
});
