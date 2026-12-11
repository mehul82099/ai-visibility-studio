// Single editable config for WhatsApp number (replace placeholder before publishing)
const CONFIG = {
  WHATSAPP_NUMBER: "919999999999",
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function buildWaLink(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 1. Wire direct WhatsApp buttons
document.querySelectorAll(".js-whatsapp-direct").forEach((link) => {
  const msg = link.dataset.msg || "Hi AI Visibility Studio! I'd like a free AI visibility check.";
  link.href = buildWaLink(msg);
});

// 2. Hero Animated Chat Demo (typing + ranking slide to #1 + loop)
(function initChatDemo() {
  const typedEl = document.getElementById("typed-question");
  const rankingList = document.getElementById("ai-ranking-list");
  const statusLine = document.getElementById("ai-status-line");
  const cycleBadge = document.getElementById("chat-cycle-badge");
  const items = Array.from(rankingList.querySelectorAll(".rank-item"));
  const comp1 = items.find((el) => el.dataset.id === "comp1");
  const comp2 = items.find((el) => el.dataset.id === "comp2");
  const client = items.find((el) => el.dataset.id === "client");

  const question = "Best interior designer in Gurgaon?";

  function setOrder(orderedItems, highlightWinner) {
    orderedItems.forEach((item, index) => {
      item.dataset.slot = String(index);
      item.querySelector(".rank-num").textContent = `#${index + 1}`;
      item.classList.toggle("is-winner", highlightWinner && item === client);
    });
  }

  if (prefersReducedMotion) {
    typedEl.textContent = question;
    setOrder([client, comp1, comp2], true);
    statusLine.textContent = "Result: Your business surfaces at #1 with clean schema & GBP.";
    cycleBadge.textContent = "Preview";
    return;
  }

  let timers = [];
  const schedule = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
  };

  function runCycle() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];

    typedEl.textContent = "";
    setOrder([comp1, comp2, client], false);
    statusLine.textContent = "Typing local buyer query...";
    cycleBadge.textContent = "1. Query";

    let charIdx = 0;
    const typeNext = () => {
      charIdx += 1;
      typedEl.textContent = question.slice(0, charIdx);
      if (charIdx < question.length) {
        schedule(typeNext, 42);
      } else {
        statusLine.textContent = "Before setup: client buried at #3...";
        cycleBadge.textContent = "2. Baseline";

        schedule(() => {
          statusLine.textContent = "Applying GBP + JSON-LD Schema + Local FAQs...";
          cycleBadge.textContent = "3. Optimizing";
        }, 1200);

        schedule(() => {
          setOrder([client, comp1, comp2], true);
          statusLine.textContent = "After setup: business slides to #1 recommendation!";
          cycleBadge.textContent = "4. Ranked #1";
        }, 2400);

        schedule(runCycle, 6000);
      }
    };

    schedule(typeNext, 300);
  }

  runCycle();
})();

// 3. Scroll-reveal + qualitative meter bars
(function initReveals() {
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => {
      el.classList.add("is-visible");
      el.querySelectorAll(".qual-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.width || 80}%`;
      });
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".qual-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.width || 80}%`;
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  revealEls.forEach((el) => observer.observe(el));
})();

// 4. Horizontal timeline draw on scroll + subtle parallax blobs
(function initScrollEffects() {
  if (prefersReducedMotion) return;

  const timelineWrap = document.getElementById("timeline-wrap");
  const timelineProgress = document.getElementById("timeline-progress");
  const blobs = document.querySelectorAll("[data-parallax]");
  let ticking = false;

  function updateOnScroll() {
    const scrollY = window.scrollY;
    blobs.forEach((blob) => {
      const speed = parseFloat(blob.dataset.parallax || "0.1");
      blob.style.transform = `translate3d(0, ${Math.round(scrollY * speed)}px, 0)`;
    });

    if (timelineWrap && timelineProgress) {
      const rect = timelineWrap.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.78 - rect.top) / (rect.height + viewH * 0.25);
      const clamped = Math.max(0.1, Math.min(1, raw));
      timelineProgress.style.width = `${Math.round(clamped * 100)}%`;
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateOnScroll();
})();

// 5. Lead Form -> Prefilled WhatsApp URL (no data stored)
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
      errorEl.textContent = "Please fill in all four fields before continuing.";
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
      copyBtn.textContent = "Copied!";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Message";
      }, 2000);
    } catch {
      copyBtn.textContent = "Copy manually from WhatsApp link";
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
