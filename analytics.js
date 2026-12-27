// analytics.js — Cookieless, Zero-PHI Azure Application Insights for Joplin RiteCare
(function () {
  var SITE_ROLE = 'ritecare-start'; // <-- Change to 'ritecare-portal' for portal.joplinritecare.org
  var CONNECTION_STRING = 'InstrumentationKey=8e65e3e9-a5a7-47e3-a34f-443bd1e99759;IngestionEndpoint=https://centralus-2.in.applicationinsights.azure.com/;LiveEndpoint=https://centralus.livediagnostics.monitor.azure.com/;ApplicationId=34a3e509-cd9e-4e63-8017-3538d7a152b7';

  if (!CONNECTION_STRING || CONNECTION_STRING.indexOf('InstrumentationKey=') === -1) {
    return;
  }

  // Extract only safe UTM attribution tags; strip all other query parameters to prevent accidental PII
  var params = new URLSearchParams(window.location.search);
  var safeUtmSource = params.get('utm_source') || 'direct';
  var safeUtmMedium = params.get('utm_medium') || 'none';
  var safeUtmCampaign = params.get('utm_campaign') || 'none';
  var cleanUrl = window.location.origin + window.location.pathname;

  var script = document.createElement('script');
  script.src = 'https://js.monitor.azure.com/scripts/b/ai.3.gbl.min.js';
  script.async = true;
  script.onload = function () {
    if (!window.Microsoft || !window.Microsoft.ApplicationInsights) return;

    var appInsights = new window.Microsoft.ApplicationInsights.ApplicationInsights({
      config: {
        connectionString: CONNECTION_STRING,
        disableCookiesUsage: true,     // Zero cookies (no consent banner needed)
        isStorageUseDisabled: true,    // Zero localStorage / sessionStorage
        disableFetchTracking: true,    // Never log API calls or form payloads
        disableAjaxTracking: true,
        disableCorrelationHeaders: true
      }
    });

    appInsights.addTelemetryInitializer(function (envelope) {
      envelope.tags = envelope.tags || {};
      envelope.tags['ai.cloud.role'] = SITE_ROLE;
      if (envelope.baseData && envelope.baseData.uri) {
        envelope.baseData.uri = cleanUrl;
      }
    });

    appInsights.loadAppInsights();
    appInsights.trackPageView({
      uri: cleanUrl,
      properties: {
        utm_source: safeUtmSource,
        utm_medium: safeUtmMedium,
        utm_campaign: safeUtmCampaign
      }
    });

    // Optional helper for tracking anonymous button/region clicks
    window.trackRiteCareEvent = function (eventName, props) {
      appInsights.trackEvent({ name: eventName }, props || {});
    };
  };

  document.head.appendChild(script);
})();
