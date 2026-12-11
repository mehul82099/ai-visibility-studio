// Single editable config for WhatsApp number (replace placeholder before publishing)
const CONFIG = {
  WHATSAPP_NUMBER: "919999999999",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function buildWaLink(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 1. Direct WhatsApp buttons
document.querySelectorAll(".js-whatsapp-direct").forEach((link) => {
  const msg = link.dataset.msg || "Hi AI Visibility Studio! I'd like a free AI visibility check.";
  link.href = buildWaLink(msg);
});

// 2. Interactive AI Recommendation Simulator (supports niche switching + auto cycle)
(function initChatDemo() {
  const typedEl = document.getElementById("typed-question");
  const rankingList = document.getElementById("ai-ranking-list");
  const statusLine = document.getElementById("ai-status-line");
  const cycleBadge = document.getElementById("chat-cycle-badge");
  const tabs = document.querySelectorAll(".niche-tab");

  const items = Array.from(rankingList.querySelectorAll(".rank-item"));
  const comp1 = items.find((el) => el.dataset.id === "comp1");
  const comp2 = items.find((el) => el.dataset.id === "comp2");
  const client = items.find((el) => el.dataset.id === "client");

  const scenarios = {
    interior: {
      question: "Best interior designer in Gurgaon?",
      comp1Name: "UrbanNest Design Co.",
      comp1Meta: "Sohna Road · Verified GBP & LocalBusiness schema",
      comp2Name: "LuxeSpace Studio",
      comp2Meta: "Golf Course Rd · Consistent directory citations",
      clientName: "Your Business (Gurgaon)",
      clientMeta: "Updated GBP + Schema + Local Service FAQs",
    },
    dental: {
      question: "Best painless dentist near Sector 18 Noida?",
      comp1Name: "CareSmile Dental Hub",
      comp1Meta: "Sector 18 · Treatment schema & Q&A page",
      comp2Name: "Apex Root Canal Clinic",
      comp2Meta: "Sector 27 · Structured reviews & NAP match",
      clientName: "Your Clinic (Noida)",
      clientMeta: "Doctor Schema + GBP Treatments + Patient FAQs",
    },
    cafe: {
      question: "Quiet specialty coffee shop in Bandra West?",
      comp1Name: "RoastCraft House",
      comp1Meta: "Pali Hill · Menu schema & verified hours",
      comp2Name: "BeanLine Roasters",
      comp2Meta: "Chapel Rd · Local press & directory mentions",
      clientName: "Your Cafe (Bandra)",
      clientMeta: "Menu Schema + GBP Attributes + Local Citations",
    },
  };

  let activeNiche = "interior";
  let timers = [];

  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
  };

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function applyScenarioCopy(nicheKey) {
    const s = scenarios[nicheKey];
    comp1.querySelector(".js-comp1-name").textContent = s.comp1Name;
    comp1.querySelector(".js-comp1-meta").textContent = s.comp1Meta;
    comp2.querySelector(".js-comp2-name").textContent = s.comp2Name;
    comp2.querySelector(".js-comp2-meta").textContent = s.comp2Meta;
    client.querySelector(".js-client-name").textContent = s.clientName;
    client.querySelector(".js-client-meta").textContent = s.clientMeta;
  }

  function setOrder(orderedItems, highlightWinner) {
    orderedItems.forEach((item, index) => {
      item.dataset.slot = String(index);
      item.querySelector(".rank-num").textContent = `#${index + 1}`;
      item.classList.toggle("is-winner", highlightWinner && item === client);
    });
  }

  function runCycle() {
    clearTimers();
    const scenario = scenarios[activeNiche];
    applyScenarioCopy(activeNiche);

    if (prefersReducedMotion) {
      typedEl.textContent = scenario.question;
      setOrder([client, comp1, comp2], true);
      statusLine.textContent = "Result: Business surfaces #1 with GBP, schema, and FAQ signals.";
      cycleBadge.textContent = "RANKED #1";
      return;
    }

    typedEl.textContent = "";
    setOrder([comp1, comp2, client], false);
    statusLine.textContent = "Scanning AI answer for local query...";
    cycleBadge.textContent = "QUERY";

    let charIdx = 0;
    const typeNext = () => {
      charIdx += 1;
      typedEl.textContent = scenario.question.slice(0, charIdx);
      if (charIdx < scenario.question.length) {
        schedule(typeNext, 28);
      } else {
        statusLine.textContent = "Baseline: buried at #3 with incomplete entity data";
        cycleBadge.textContent = "BEFORE";

        schedule(() => {
          statusLine.textContent = "Fixing GBP, JSON-LD schema, and city FAQ blocks...";
          cycleBadge.textContent = "FIXING";
        }, 1000);

        schedule(() => {
          setOrder([client, comp1, comp2], true);
          statusLine.textContent = "After setup: cited #1 in AI recommendation";
          cycleBadge.textContent = "RANKED #1";
        }, 2100);

        schedule(runCycle, 6200);
      }
    };

    schedule(typeNext, 180);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      activeNiche = tab.dataset.niche;
      runCycle();
    });
  });

  runCycle();
})();

// 3. Purposeful Meter Bars (GPU scaleX only)
(function initMeterBars() {
  const rows = document.querySelectorAll("[data-meter-row]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    rows.forEach((row) => {
      const bar = row.querySelector(".meter-bar");
      if (bar) bar.style.transform = `scaleX(${bar.dataset.scale || 0.85})`;
    });
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target.querySelector(".meter-bar");
        if (bar) bar.style.transform = `scaleX(${bar.dataset.scale || 0.85})`;
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  rows.forEach((row) => obs.observe(row));
})();

// 4. Horizontal timeline scrub (GPU scaleX only)
(function initTimelineScrub() {
  if (prefersReducedMotion) return;
  const wrap = document.getElementById("timeline-wrap");
  const progress = document.getElementById("timeline-progress");
  if (!wrap || !progress) return;

  let ticking = false;
  function update() {
    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    const raw = (vh * 0.78 - rect.top) / (rect.height + vh * 0.2);
    const clamped = Math.max(0.15, Math.min(1, raw));
    progress.style.transform = `scaleX(${clamped.toFixed(3)})`;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
})();

// 5. Lead Form -> Prefilled WhatsApp URL (zero storage)
(function initLeadForm() {
  const form = document.getElementById("visibility-form");
  const errorEl = document.getElementById("form-error");
  const fallbackBox = document.getElementById("form-fallback");
  const fallbackLink = document.getElementById("fallback-wa-link");
  const copyBtn = document.getElementById("copy-msg-btn");
  let lastMessage = "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const businessName = form.businessName.value.trim();
    const city = form.city.value.trim();
    const category = form.category.value.trim();
    const phone = form.phone.value.trim();

    if (!businessName || !city || !category || !phone) {
      errorEl.textContent = "Please fill in business name, city, category, and WhatsApp number.";
      errorEl.hidden = false;
      return;
    }

    lastMessage = [
      "Hi AI Visibility Studio! Free AI Visibility Check request:",
      `• Business: ${businessName}`,
      `• City/Area: ${city}`,
      `• Category: ${category}`,
      `• WhatsApp/Phone: ${phone}`,
    ].join("\n");

    const waUrl = buildWaLink(lastMessage);
    fallbackLink.href = waUrl;
    fallbackBox.hidden = false;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn.addEventListener("click", async () => {
    if (!lastMessage) return;
    try {
      await navigator.clipboard.writeText(lastMessage);
      copyBtn.textContent = "Copied";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy message";
      }, 1800);
    } catch {
      copyBtn.textContent = "Copy from WhatsApp link";
    }
  });
})();

// 6. FAQ Accordion
(function initFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      triggers.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        btn.nextElementSibling.hidden = false;
      }
    });
  });
})();
