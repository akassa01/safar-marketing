// Storefront-less form: Apple redirects to the visitor's own regional store.
export const APP_STORE_ID = "6759003685";
export const APP_STORE_PROVIDER_TOKEN = "128501282";
export const APP_STORE_CANONICAL_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

export function appStoreCampaignUrl(campaign = "web"): string {
  const params = new URLSearchParams({
    pt: APP_STORE_PROVIDER_TOKEN,
    ct: campaign,
    mt: "8",
  });
  return `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?${params.toString()}`;
}

export const APP_STORE_URL = appStoreCampaignUrl("web");
