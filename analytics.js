// analytics.js — Cookieless, Zero-PHI Azure Application Insights + Auto Click Events
(function () {
  var SITE_ROLE = 'ritecare-start';
  var CONNECTION_STRING = 'InstrumentationKey=8e65e3e9-a5a7-47e3-a34f-443bd1e99759;IngestionEndpoint=https://centralus-2.in.applicationinsights.azure.com/;LiveEndpoint=https://centralus.livediagnostics.monitor.azure.com/;ApplicationId=34a3e509-cd9e-4e63-8017-3538d7a152b7';

  if (!CONNECTION_STRING || CONNECTION_STRING.indexOf('InstrumentationKey=') === -1) {
    return;
  }

  // Extract only safe UTM attribution tags; strip all other query parameters
  var params = new URLSearchParams(window.location.search);
  var safeUtmSource = params.get('utm_source') || 'direct';
  var safeUtmMedium = params.get('utm_medium') || 'none';
  var safeUtmCampaign = params.get('utm_campaign') || 'none';
  var cleanUrl = window.location.origin + window.location.pathname;

  function cleanText(str) {
    return (str || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  var script = document.createElement('script');
  script.src = 'https://js.monitor.azure.com/scripts/b/ai.3.gbl.min.js';
  script.async = true;
  script.onload = function () {
    if (!window.Microsoft || !window.Microsoft.ApplicationInsights) return;

    var appInsights = new window.Microsoft.ApplicationInsights.ApplicationInsights({
      config: {
        connectionString: CONNECTION_STRING,
        disableCookiesUsage: true,     // Zero cookies
        isStorageUseDisabled: true,    // Zero localStorage / sessionStorage
        disableFetchTracking: true,    // Never log API calls or payloads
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

    window.trackRiteCareEvent = function (eventName, props) {
      appInsights.trackEvent({ name: eventName }, props || {});
    };

    // 1. Track outbound resource clicks (First Steps, transit, portal.joplinritecare.org, etc.)
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href]');
      if (link) {
        try {
          var url = new URL(link.href, window.location.origin);
          if (url.origin !== window.location.origin && (url.protocol === 'http:' || url.protocol === 'https:')) {
            window.trackRiteCareEvent('outbound_click', {
              destination_host: url.hostname,
              link_label: cleanText(link.textContent) || url.hostname
            });
          }
        } catch (err) {}
        return;
      }

      // 2. Track static pathway / category button clicks (never logs text inputs)
      var btn = e.target.closest('button');
      if (btn) {
        var label = cleanText(btn.getAttribute('data-track') || btn.textContent);
        if (label) {
          window.trackRiteCareEvent('button_click', { label: label });
        }
      }
    });

    // 3. Track dropdown selections (e.g., Missouri region, age bracket, or service type)
    document.addEventListener('change', function (e) {
      var select = e.target.closest('select');
      if (select && select.selectedOptions && select.selectedOptions.length > 0) {
        var choice = cleanText(select.selectedOptions[0].textContent);
        if (choice) {
          window.trackRiteCareEvent('selection_changed', {
            control: cleanText(select.id || select.name || 'dropdown'),
            choice: choice
          });
        }
      }
    });
  };

  document.head.appendChild(script);
})();
