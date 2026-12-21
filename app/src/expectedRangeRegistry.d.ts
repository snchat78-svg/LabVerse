export type ExpectedRangeRecord = {
  recordId: string;
  variableName: string;
  operationalDefinition: string;
  unit: string;
  lower: number;
  upper: number;
  lowerInclusive: boolean;
  upperInclusive: boolean;
  source: {
    sourceId: string;
    title: string;
    canonicalUrl: string;
    locator: string;
    citation: string;
    contentStatus: "VERIFIED_FOR_USE";
    rightsStatus: "PERMITTED_FOR_THIS_USE";
  };
  method: {
    reference: string;
    provenanceStatus: "VERIFIED";
  };
  review: {
    domainReviewStatus: "APPROVED";
    hazardReviewStatus: "PASSED" | "REVIEWED_NOT_APPLICABLE";
    reviewerReference: string;
    reviewedAt: string;
  };
};
export const EXPECTED_RANGE_REGISTRY_VERSION: number;
export const SOURCE_BACKED_EXPECTED_RANGES: readonly ExpectedRangeRecord[];
