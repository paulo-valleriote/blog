// AdSense publisher ID (same one published in public/ads.txt). It is public by design.
export const adsClient = 'ca-pub-2220831257290319';
// Ad unit "blog-articles" from the AdSense panel; PUBLIC_ADSENSE_SLOT overrides it locally.
export const adsSlot: string | undefined = (import.meta.env.PUBLIC_ADSENSE_SLOT ?? '9095963523') || undefined;
