'use client';

import { usePathname } from 'next/navigation';

// The airport and airline detail pages are templated and noindexed, so the
// AdSense code is kept off them. AdSense reviews every page of a site, and
// Google asks that ad code not go on auto-generated pages.
const NO_ADS_UNDER = ['/airport/', '/airline/'];

export default function AdSenseScript() {
  const pathname = usePathname() ?? '';
  if (NO_ADS_UNDER.some(prefix => pathname.startsWith(prefix))) return null;

  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4968149586636962"
      crossOrigin="anonymous"
    />
  );
}
