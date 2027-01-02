"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { APP_STORE_ID, appStoreCampaignUrl } from "@/lib/appStore";

const STORAGE_KEY = "safar.campaign";
const CAMPAIGN_PATTERN = /^[a-zA-Z0-9_-]{1,40}$/;

function readCampaign(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("ct") ?? params.get("utm_source");
    if (fromUrl && CAMPAIGN_PATTERN.test(fromUrl)) {
      sessionStorage.setItem(STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored && CAMPAIGN_PATTERN.test(stored)) {
      return stored;
    }
  } catch {
    // sessionStorage can be blocked in private contexts; keep the default ct=web link.
  }
  return null;
}

function rewriteLinks(campaign: string) {
  const target = appStoreCampaignUrl(campaign);
  const links = document.querySelectorAll<HTMLAnchorElement>(
    `a[href*="apps.apple.com"][href*="id${APP_STORE_ID}"]`,
  );
  for (const link of links) {
    if (link.href !== target) link.href = target;
  }
}

/**
 * Carries an incoming `?ct=` (or `?utm_source=`) campaign token across the session
 * and applies it to every App Store download link, so landing pages linked from
 * Pinterest, Reddit, or social posts still get attributed in App Store Connect.
 */
export default function CampaignLinkRewriter() {
  const pathname = usePathname();

  useEffect(() => {
    const campaign = readCampaign();
    if (!campaign) return;

    rewriteLinks(campaign);
    const observer = new MutationObserver(() => rewriteLinks(campaign));
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
