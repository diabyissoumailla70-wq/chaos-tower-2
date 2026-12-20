(() => {
  const config = window.CHAOS_ADS_CONFIG || {};
  const publisherId = String(config.publisherId || "").trim();

  if (config.provider !== "adsense" || !/^ca-pub-\d{16,}$/.test(publisherId)) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
  document.head.appendChild(script);

  const manualSlotConfigured = Boolean(
    (config.adSlots && (config.adSlots.menu || config.adSlots.stageClear))
  );

  if (config.autoAds && !manualSlotConfigured) {
    script.addEventListener("load", () => {
      (window.adsbygoogle = window.adsbygoogle || []).push({
        google_ad_client: publisherId,
        enable_page_level_ads: true
      });
    });
  }

  const slots = config.adSlots || {};
  const containers = [
    ["ad-menu", slots.menu],
    ["ad-stage-clear", slots.stageClear]
  ];

  script.addEventListener("load", () => {
    containers.forEach(([containerId, slotId]) => {
      if (!slotId) return;
      const container = document.getElementById(containerId);
      if (!container) return;

      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.display = "block";
      ad.style.minHeight = "50px";
      ad.setAttribute("data-ad-client", publisherId);
      ad.setAttribute("data-ad-slot", slotId);
      ad.setAttribute("data-ad-format", "auto");
      ad.setAttribute("data-full-width-responsive", "true");
      container.appendChild(ad);
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
  });
})();
