export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-irq" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.irqmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Irq" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iraq Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Iraq's public-sector market-entry and procurement compliance pipeline, covering statutory authority, registration, culture catalogs, and governor-driven phase transitions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/irq-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryAuthority": "entityId",
  "MarketEntryRegistration": "entityId",
  "CultureCatalogEntry": "entityId",
  "GovernorPhase": "entityId",
  "AuthorityMismatch": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry": {
    "objectType": "MarketEntryRegistration",
    "primaryKey": "entityId"
  },
  "advance-governor-phase": {
    "objectType": "MarketEntryRegistration",
    "primaryKey": "entityId"
  },
  "flag-authority-mismatch": {
    "objectType": "AuthorityMismatch",
    "primaryKey": "entityId"
  },
  "verify-tax-status": {
    "objectType": "MarketEntryRegistration",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
