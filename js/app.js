/* Joplin RiteCare: Where to Start Finder (v1.5)
- Stateless, client-side navigation engine.
- Zero cookies, zero storage APIs, zero server transmission.
 */
(function () {
  "use strict";

  var VALID_REGIONS = [
    "southwest",
    "kc-west",
    "northwest",
    "central",
    "northeast",
    "stl-east",
    "south-southeast"
  ];

  var WAIT_HELP_COPY = {
    en: {
      heading: "5. While You Wait & School Help",
      subtitle: "Everyday communication ideas, optional evaluation prep, plain-English school acronyms, Age-3 transition steps, and a zero-PHI school evaluation request starter.",
      linkText: "Open Guide \u2192",
      href: "while-you-wait.html"
    },
    es: {
      heading: "5. Mientras espera y ayuda escolar",
      subtitle: "Ideas diarias de comunicación, preparación opcional para citas, guía de siglas escolares, transición a los 3 años y un borrador privado para solicitar evaluación escolar.",
      linkText: "Abrir guía \u2192",
      href: "while-you-wait.html?lang=es"
    }
  };

  var state = {
    lang: "en",
    age: "0-3",
    worry: "speech",
    region: "southwest",
    transportOpen: false,
    data: null
  };

  function getInitialParams() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang === "es" || urlLang === "en") {
        state.lang = urlLang;
      } else if (navigator.language && navigator.language.toLowerCase().indexOf("es") === 0) {
        state.lang = "es";
      }
      var urlRegion = params.get("region");
      if (urlRegion && VALID_REGIONS.indexOf(urlRegion) !== -1) {
        state.region = urlRegion;
      }
    } catch (e) {
      // Ignore URL parsing errors on older browsers
    }
  }

  function cleanTel(phone) {
    return "tel:" + phone.replace(/[^0-9+]/g, "");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function renderPills(containerId, items, activeId, onSelect) {
    var container = document.getElementById(containerId);
    container.innerHTML = "";
    items.forEach(function (item) {
      var btn = el("button", "pill-btn", item.label);
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", item.id === activeId ? "true" : "false");
      btn.addEventListener("click", function () {
        onSelect(item.id);
      });
      container.appendChild(btn);
    });
  }

  function renderCards(ui, resources, cardKeys) {
    var container = document.getElementById("roadmap-cards");
    container.innerHTML = "";

    cardKeys.forEach(function (key) {
      var entry = resources[key] && resources[key][state.lang];
      if (!entry) return;

      var card = el("article", "resource-card" + (entry.isPrimary ? " is-primary" : ""));
      card.appendChild(el("span", "card-badge", entry.stepBadge));
      card.appendChild(el("h3", "card-title", entry.title));
      card.appendChild(el("p", "card-desc", entry.description));

      var actions = el("div", "card-actions");

      var link = el("a", "action-btn", ui.openLinkLabel + " →");
      link.href = entry.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);

      if (entry.phone) {
        var phoneLink = el("a", "phone-chip", ui.callLabel + ": " + entry.phone);
        phoneLink.href = cleanTel(entry.phone);
        actions.appendChild(phoneLink);
      }

      card.appendChild(actions);

      if (entry.phoneNote) {
        card.appendChild(el("p", "phone-note", entry.phoneNote));
      }

      container.appendChild(card);
    });
  }

  function renderTransport(ui) {
    var t = ui.transportSection;

    document.getElementById("ride-jump-btn").textContent = ui.rideJumpLabel + " ↓";
    document.getElementById("transport-heading").textContent = t.heading;
    document.getElementById("transport-subtitle").textContent = t.subtitle;

    var toggleBtn = document.getElementById("transport-toggle");
    var body = document.getElementById("transport-body");
    toggleBtn.setAttribute("aria-expanded", state.transportOpen ? "true" : "false");
    toggleBtn.textContent = state.transportOpen ? t.toggleHide : t.toggleShow;
    body.hidden = !state.transportOpen;

    // Pediatric & Parent Rules Box
    document.getElementById("family-rules-title").textContent = t.familyRulesTitle;
    var rulesList = document.getElementById("family-rules-list");
    rulesList.innerHTML = "";
    t.familyRules.forEach(function (ruleText) {
      rulesList.appendChild(el("li", "", ruleText));
    });

    // Card A: Statewide MO HealthNet NEMT
    document.getElementById("nemt-badge").textContent = t.nemtBadge;
    document.getElementById("nemt-title").textContent = t.nemtTitle;
    document.getElementById("nemt-body").textContent = t.nemtBody;
    document.getElementById("nemt-child-policy").textContent = t.nemtChildPolicy;

    var nemtLink = document.getElementById("nemt-link");
    nemtLink.textContent = t.nemtLinkText + " →";
    nemtLink.href = t.nemtUrl;

    document.getElementById("nemt-plans-heading").textContent = t.nemtPlansHeading;
    var plansList = document.getElementById("nemt-plans-list");
    plansList.innerHTML = "";
    t.nemtPlans.forEach(function (plan) {
      var row = el("div", "plan-row");
      row.appendChild(el("span", "plan-name", plan.name));
      var call = el("a", "plan-call", ui.callLabel + ": " + plan.phone);
      call.href = cleanTel(plan.phone);
      row.appendChild(call);
      plansList.appendChild(row);
    });
    document.getElementById("nemt-complaint-note").textContent = t.nemtComplaintNote;

    // Statewide 7-Region Selector
    document.getElementById("region-prompt").textContent = t.regionPrompt;
    renderPills("region-options", t.regions, state.region, function (selectedRegion) {
      state.region = selectedRegion;
      render(false);
    });

    var activeRegionObj = t.regions.filter(function (r) {
      return r.id === state.region;
    })[0] || t.regions[0];

    document.getElementById("region-counties").textContent = activeRegionObj.counties;

    // Regional Providers List (each includes explicit Child & Parent Policy)
    var providersList = document.getElementById("regional-providers-list");
    providersList.innerHTML = "";
    activeRegionObj.providers.forEach(function (prov) {
      var card = el("article", "resource-card is-transport");
      card.appendChild(el("span", "card-badge", prov.badge));
      card.appendChild(el("h3", "card-title", prov.name));
      card.appendChild(el("p", "card-desc", prov.description));

      var policyBox = el("p", "child-policy-box");
      policyBox.appendChild(el("strong", "", t.childRuleLabel + " "));
      policyBox.appendChild(document.createTextNode(prov.childPolicy));
      card.appendChild(policyBox);

      var actions = el("div", "card-actions");
      var link = el("a", "action-btn", prov.linkText + " →");
      link.href = prov.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);

      if (prov.phone) {
        var phone = el("a", "phone-chip", ui.callLabel + ": " + prov.phone);
        phone.href = cleanTel(prov.phone);
        actions.appendChild(phone);
      }

      card.appendChild(actions);

      if (prov.note) {
        card.appendChild(el("p", "phone-note", prov.note));
      }
      providersList.appendChild(card);
    });

    // Statewide Safety Net (MO Rides + United Way 2-1-1)
    document.getElementById("statewide-badge").textContent = t.statewideBadge;
    document.getElementById("statewide-title").textContent = t.statewideTitle;
    document.getElementById("statewide-body").textContent = t.statewideBody;

    var statewideList = document.getElementById("statewide-options-list");
    statewideList.innerHTML = "";
    t.statewideOptions.forEach(function (opt) {
      var item = el("div", "sub-resource-item");
      item.appendChild(el("h4", "sub-resource-title", opt.name));
      item.appendChild(el("p", "sub-resource-note", opt.note));

      var actions = el("div", "card-actions");
      var link = el("a", "inline-link", opt.linkText + " →");
      link.href = opt.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      actions.appendChild(link);

      if (opt.phone) {
        var phone = el("a", "phone-chip", ui.callLabel + ": " + opt.phone);
        phone.href = cleanTel(opt.phone);
        actions.appendChild(phone);
      }

      item.appendChild(actions);
      statewideList.appendChild(item);
    });
  }

  function renderWhileYouWait() {
    var copy = WAIT_HELP_COPY[state.lang] || WAIT_HELP_COPY.en;
    var heading = document.getElementById("wait-help-heading");
    var subtitle = document.getElementById("wait-help-subtitle");
    var link = document.getElementById("wait-help-link");

    if (heading) heading.textContent = copy.heading;
    if (subtitle) subtitle.textContent = copy.subtitle;
    if (link) {
      link.textContent = copy.linkText;
      link.setAttribute("href", copy.href);
    }
  }

  function render(announceUpdate) {
    if (!state.data) return;
    var ui = state.data.ui[state.lang];
    var roadmap = state.data.roadmaps[state.age][state.worry];

    document.documentElement.lang = state.lang;
    document.title = ui.pageTitle;

    document.getElementById("brand-title").textContent = ui.brandTitle;
    document.getElementById("brand-subtitle").textContent = ui.brandSubtitle;
    document.getElementById("intro-text").textContent = ui.introText;
    document.getElementById("privacy-badge").textContent = ui.privacyBadge;
    document.getElementById("step1-label").textContent = ui.step1Label;
    document.getElementById("step2-label").textContent = ui.step2Label;
    document.getElementById("step3-label").textContent = ui.step3Label;
    document.getElementById("step3-subtitle").textContent = ui.step3Subtitle;
    document.getElementById("print-btn").textContent = ui.printButton;

    var langBtn = document.getElementById("lang-toggle");
    langBtn.textContent = ui.switchLangLabel;
    langBtn.setAttribute("aria-label", ui.switchLangAria);

    renderPills("age-options", ui.ages, state.age, function (selectedAge) {
      state.age = selectedAge;
      render(true);
    });

    renderPills("worry-options", ui.worries, state.worry, function (selectedWorry) {
      state.worry = selectedWorry;
      render(true);
    });

    var activeWorryObj = ui.worries.filter(function (w) {
      return w.id === state.worry;
    })[0];
    document.getElementById("worry-hint").textContent = activeWorryObj ? activeWorryObj.hint : "";

    renderCards(ui, state.data.resources, roadmap.cards);

    document.getElementById("tip-header").textContent = ui.tipHeader;
    document.getElementById("tip-text").textContent = roadmap.tip[state.lang];

    var hearingBox = document.getElementById("hearing-callout");
    if (state.worry === "hearing") {
      hearingBox.hidden = false;
      document.getElementById("hearing-callout-title").textContent = ui.hearingCalloutTitle;
      document.getElementById("hearing-callout-body").textContent = ui.hearingCalloutBody;
      var hLink = document.getElementById("hearing-callout-link");
      hLink.textContent = ui.hearingCalloutLinkText + " →";
      hLink.href = ui.hearingCalloutLinkUrl;
      var hPhone = document.getElementById("hearing-callout-phone");
      hPhone.textContent = ui.callLabel + ": " + ui.hearingCalloutPhone;
      hPhone.href = cleanTel(ui.hearingCalloutPhone);
    } else {
      hearingBox.hidden = true;
    }

    renderTransport(ui);
    renderWhileYouWait();

    document.getElementById("out-of-area-title").textContent = ui.outOfAreaTitle;
    document.getElementById("out-of-area-body").textContent = ui.outOfAreaBody;
    var moLink = document.getElementById("mo-locations-link");
    moLink.textContent = ui.moLocationsLinkText + " →";
    moLink.href = ui.moLocationsUrl;
    var natLink = document.getElementById("national-link");
    natLink.textContent = ui.nationalLinkText + " →";
    natLink.href = ui.nationalUrl;

    document.getElementById("disclaimer-text").textContent = ui.disclaimer;
    document.getElementById("review-stamp").textContent =
      (state.lang === "es" ? "Enlaces verificados: " : "Links verified: ") +
      state.data.meta.lastReviewed +
      " • v" +
      state.data.meta.version;

    if (announceUpdate) {
      var activeAgeObj = ui.ages.filter(function (a) {
        return a.id === state.age;
      })[0];
      var msg = ui.liveUpdateAnnouncement
        .replace("{age}", activeAgeObj ? activeAgeObj.label : state.age)
        .replace("{worry}", activeWorryObj ? activeWorryObj.label : state.worry);
      document.getElementById("live-status").textContent = msg;
    }
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {
          // Non-fatal if offline caching cannot register
        });
      });
    }
  }

  function init() {
    getInitialParams();

    document.getElementById("lang-toggle").addEventListener("click", function () {
      state.lang = state.lang === "en" ? "es" : "en";
      render(true);
    });

    document.getElementById("print-btn").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("transport-toggle").addEventListener("click", function () {
      state.transportOpen = !state.transportOpen;
      render(false);
    });

    document.getElementById("ride-jump-btn").addEventListener("click", function () {
      state.transportOpen = true;
      render(false);
      var sec = document.getElementById("transport-section");
      if (sec && sec.scrollIntoView) {
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    fetch("data/content.json")
      .then(function (resp) {
        if (!resp.ok) throw new Error("Failed to load content.json");
        return resp.json();
      })
      .then(function (json) {
        state.data = json;
        render(false);
      })
      .catch(function () {
        var container = document.getElementById("roadmap-cards");
        container.innerHTML =
          '<p>Unable to load resources. Visit <a href="https://portal.joplinritecare.org">portal.joplinritecare.org</a> or call 417-623-3219.</p>';
      });

    registerServiceWorker();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
