// Reserved integration configuration. No scripts or personal data are sent until
// the owner provides real IDs and the relevant consent handling is configured.
export interface TrackingConfiguration { metaPixelId: string | null; ga4MeasurementId: string | null; clarityProjectId: string | null }
export const trackingConfiguration: TrackingConfiguration = { metaPixelId: null, ga4MeasurementId: null, clarityProjectId: null };
