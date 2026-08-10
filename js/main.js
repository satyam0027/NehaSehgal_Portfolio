/* ============================================
   Nehha Sehgal — main.js
   ============================================ */

/* ---------- Form delivery ---------- */
/* Enquiries are sent to this inbox via FormSubmit (no API key needed). */
const CONTACT_EMAIL = "iamnehasehgal01@gmail.com";
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/" + CONTACT_EMAIL;

/* Optional EmailJS override — only used if you uncomment the CDN and fill these in */
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_LEAD_TEMPLATE_ID = "YOUR_LEAD_TEMPLATE_ID";

const SERVICE_STORAGE_KEY = "neha_interested_service";

/* ---------- Mulank descriptions (1–9) ---------- */
const MULANK_DESCRIPTIONS = {
  1: "You carry the energy of a pioneer — independent, ambitious, and driven to lead. Your path rewards courage, originality, and taking initiative.",
  2: "You are a natural diplomat — sensitive, cooperative, and intuitive. Harmony, partnership, and emotional intelligence are your greatest strengths.",
  3: "Creativity and expression define you. Optimistic and communicative, you thrive when sharing ideas, inspiring others, and bringing joy into everyday life.",
  4: "Steady and practical, you build lasting foundations. Discipline, reliability, and a methodical approach help you turn plans into tangible results.",
  5: "Freedom and change energise you. Adventurous and adaptable, you learn through experience and excel when variety and movement are part of your path.",
  6: "Nurturing and responsible, you shine in relationships and care. Home, family, and creating beauty or harmony are central to your life purpose.",
  7: "You are the seeker — analytical, introspective, and drawn to deeper truths. Wisdom comes through study, solitude, and trusting your inner knowing.",
  8: "Power and achievement call you. Ambitious and resilient, you are built for leadership in material and professional realms when balanced with integrity.",
  9: "Compassionate and idealistic, you carry a humanitarian spirit. Your journey involves giving, wisdom, and completing cycles with grace.",
};

/* ============================================
   Init
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  initEmailJS();
  initMobileNav();
  initStickyHeader();
  initSmoothScrollOffset();
  initScrollReveal();
  initServiceCTAs();
  initMulankCalculator();
  initFAQ();
  initCarousel();
  initContactForm();
  initLeadMagnet();
  initFooterYear();
  restoreServicePreference();
  initHeroVideo();
});

/* ---------- Hero video (respect reduced motion) ---------- */
function initHeroVideo() {
  const video = document.querySelector(".hero__video");
  if (!video) return;

  if (prefersReducedMotion()) {
    video.pause();
    video.removeAttribute("autoplay");
    return;
  }

  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Autoplay blocked — stay on poster / first frame
    });
  }
}

/* ---------- EmailJS init ---------- */
function initEmailJS() {
  if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
}

/* ============================================
   1. Mobile nav
   ============================================ */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const isMobile = () => window.matchMedia("(max-width: 899px)").matches;

  const openMenu = () => {
    menu.hidden = false;
    void menu.offsetWidth;
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
  };

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");

    const finish = () => {
      if (!menu.classList.contains("is-open")) {
        menu.hidden = true;
      }
    };

    const onEnd = (e) => {
      if (e.target !== menu || e.propertyName !== "transform") return;
      menu.removeEventListener("transitionend", onEnd);
      finish();
    };

    menu.addEventListener("transitionend", onEnd);
    setTimeout(finish, 400);
  };

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    if (isOpen) closeMenu();
    else openMenu();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (isMobile()) closeMenu();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobile() && toggle.getAttribute("aria-expanded") === "true") {
      menu.classList.remove("is-open");
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("nav-open");
    }
  });
}

/* ============================================
   2. Sticky header shrink
   ============================================ */
function initStickyHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ============================================
   Smooth scroll offset for sticky header
   ============================================ */
function initSmoothScrollOffset() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const header = document.getElementById("site-header");
      const headerH = header ? header.offsetHeight : 56;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;

      window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });

      // Update URL without jump
      if (history.pushState) {
        history.pushState(null, "", id);
      }
    });
  });
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ============================================
   3. IntersectionObserver scroll-reveal
   ============================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================
   7. CTA → contact + pre-fill service
   ============================================ */
function initServiceCTAs() {
  document.querySelectorAll("[data-service]").forEach((el) => {
    el.addEventListener("click", () => {
      const service = el.getAttribute("data-service");
      if (!service) return;
      sessionStorage.setItem(SERVICE_STORAGE_KEY, service);
      setServiceDropdown(service);
    });
  });
}

function setServiceDropdown(service) {
  const select = document.getElementById("service");
  if (!select) return;

  const match = Array.from(select.options).find((opt) => opt.value === service);
  if (match) {
    select.value = service;
  } else if (service === "Personal Consultation") {
    select.value = "Personal Numerology Consultation";
  }
}

function restoreServicePreference() {
  const saved = sessionStorage.getItem(SERVICE_STORAGE_KEY);
  if (saved) setServiceDropdown(saved);
}

/* ============================================
   4. Mulank calculator
   ============================================ */
function initMulankCalculator() {
  const form = document.getElementById("mulank-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dobInput = document.getElementById("dob");
    const errorEl = document.getElementById("dob-error");
    const resultEl = document.getElementById("mulank-result");
    const numberEl = document.getElementById("mulank-number");
    const descEl = document.getElementById("mulank-desc");

    errorEl.textContent = "";
    dobInput.classList.remove("is-invalid");

    if (!dobInput.value) {
      errorEl.textContent = "Please enter your date of birth.";
      dobInput.classList.add("is-invalid");
      return;
    }

    const mulank = calculateMulank(dobInput.value);
    if (!mulank) {
      errorEl.textContent = "Please enter a valid date.";
      dobInput.classList.add("is-invalid");
      return;
    }

    numberEl.textContent = String(mulank);
    descEl.textContent = MULANK_DESCRIPTIONS[mulank] || "";
    resultEl.hidden = false;

    if (!prefersReducedMotion()) {
      resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

/**
 * Mulank = digital root of the day of birth (1–9).
 * e.g. born on the 29th → 2+9 = 11 → 1+1 = 2
 */
function calculateMulank(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) return null;

  let day = date.getDate();
  while (day > 9) {
    day = String(day)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return day;
}

/* ============================================
   5. FAQ accordion (one open at a time)
   ============================================ */
function initFAQ() {
  const accordion = document.getElementById("faq-accordion");
  if (!accordion) return;

  const triggers = accordion.querySelectorAll(".faq__trigger");

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);

      // Close all
      triggers.forEach((other) => {
        const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) {
          otherPanel.style.maxHeight = null;
          otherPanel.classList.remove("is-open");
          otherPanel.hidden = true;
        }
      });

      // Open clicked if it was closed
      if (!expanded && panel) {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        panel.classList.add("is-open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });
}

/* ============================================
   6. Testimonials carousel + swipe
   ============================================ */
function initCarousel() {
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsWrap = document.getElementById("carousel-dots");
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const slides = Array.from(track.children);
  let index = 0;
  let touchStartX = 0;
  let touchDeltaX = 0;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel__dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.setAttribute("aria-selected", di === index ? "true" : "false"));
    slides.forEach((slide, si) => {
      slide.setAttribute("aria-hidden", si === index ? "false" : "true");
    });
  }

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  // Touch swipe
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchDeltaX = 0;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchmove",
    (e) => {
      touchDeltaX = e.changedTouches[0].screenX - touchStartX;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    () => {
      if (Math.abs(touchDeltaX) > 50) {
        if (touchDeltaX < 0) goTo(index + 1);
        else goTo(index - 1);
      }
    },
    { passive: true }
  );

  // Keyboard on region
  const region = track.closest(".carousel");
  if (region) {
    region.setAttribute("tabindex", "0");
    region.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
    });
  }

  goTo(0);
}

/* ============================================
   Email send (EmailJS pattern + graceful fallback)
   ============================================ */
async function sendEnquiryEmail(formData) {
  const payload = {
    full_name: formData.full_name || "",
    email: formData.email || "",
    phone: formData.phone || "",
    service: formData.service || "",
    message: formData.message || "",
    form_type: formData.form_type || "Consultation Enquiry",
  };

  // Optional EmailJS path (if configured)
  if (
    typeof emailjs !== "undefined" &&
    EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
    EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
  ) {
    const templateId =
      payload.form_type === "Lead Magnet Signup"
        ? EMAILJS_LEAD_TEMPLATE_ID !== "YOUR_LEAD_TEMPLATE_ID"
          ? EMAILJS_LEAD_TEMPLATE_ID
          : EMAILJS_TEMPLATE_ID
        : EMAILJS_TEMPLATE_ID;

    return emailjs.send(EMAILJS_SERVICE_ID, templateId, payload);
  }

  const subject =
    payload.form_type === "Lead Magnet Signup"
      ? "Lead Magnet Signup — Free Mulank Guide"
      : "Website Enquiry — " + (payload.service || "General");

  // 1) Try FormSubmit AJAX with FormData (avoids JSON CORS preflight issues)
  try {
    await sendViaFormSubmitAjax(payload, subject);
    return { success: true };
  } catch (ajaxErr) {
    console.warn("FormSubmit AJAX failed, trying iframe fallback…", ajaxErr);
  }

  // 2) Fallback: classic POST into a hidden iframe (works when fetch is blocked)
  try {
    await sendViaFormSubmitIframe(payload, subject);
    return { success: true };
  } catch (iframeErr) {
    console.warn("FormSubmit iframe failed, opening mail app…", iframeErr);
  }

  // 3) Last resort: open the visitor's email app addressed to Nehha
  openMailtoFallback(payload, subject);
  return { success: true, fallback: "mailto" };
}

function buildFormSubmitFields(payload, subject) {
  const pageUrl = window.location.href.startsWith("http")
    ? window.location.href.split("#")[0]
    : "https://nehasehgal.com/";

  return {
    name: payload.full_name || "Website visitor",
    email: payload.email || CONTACT_EMAIL,
    phone: payload.phone || "—",
    service: payload.service || "—",
    message: payload.message || "—",
    form_type: payload.form_type || "Consultation Enquiry",
    _subject: subject,
    _template: "table",
    _replyto: payload.email || CONTACT_EMAIL,
    // Helps FormSubmit accept submissions (required when not on a public domain yet)
    _url: pageUrl,
  };
}

async function sendViaFormSubmitAjax(payload, subject) {
  if (!window.location.protocol.startsWith("http")) {
    throw new Error(
      "Open this site through a local server (http://localhost), not as a file://"
    );
  }

  const fields = buildFormSubmitFields(payload, subject);
  const body = new FormData();
  Object.entries(fields).forEach(([key, value]) => body.append(key, value));

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
  });

  const raw = await response.text();
  let result = {};
  try {
    result = JSON.parse(raw);
  } catch (_) {
    if (response.ok) return { success: true };
    throw new Error("FormSubmit returned a non-JSON error response");
  }

  const msg = String(result.message || "");
  // First-time setup: FormSubmit emails an activation link — treat as soft success
  if (/activat/i.test(msg)) {
    return { success: true, needsActivation: true, message: msg };
  }

  if (!response.ok || result.success === false || result.success === "false") {
    throw new Error(msg || "FormSubmit rejected the submission");
  }

  return result;
}

function sendViaFormSubmitIframe(payload, subject) {
  return new Promise((resolve, reject) => {
    const fields = buildFormSubmitFields(payload, subject);
    const frameName = "formsubmit_frame_" + Date.now();
    const iframe = document.createElement("iframe");
    iframe.name = frameName;
    iframe.title = "Form submission";
    iframe.style.cssText = "display:none;width:0;height:0;border:0;";
    document.body.appendChild(iframe);

    const form = document.createElement("form");
    form.method = "POST";
    form.action = "https://formsubmit.co/" + CONTACT_EMAIL;
    form.target = frameName;
    form.style.display = "none";

    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = String(value);
      form.appendChild(input);
    });

    // Avoid navigating the parent page
    const next = document.createElement("input");
    next.type = "hidden";
    next.name = "_next";
    next.value = window.location.href.split("#")[0] + "#contact";
    form.appendChild(next);

    document.body.appendChild(form);

    const cleanup = () => {
      form.remove();
      iframe.remove();
    };

    iframe.addEventListener("load", () => {
      cleanup();
      resolve({ success: true });
    });

    try {
      form.submit();
    } catch (err) {
      cleanup();
      reject(err);
      return;
    }

    // Resolve even if load event is inconsistent across browsers
    setTimeout(() => {
      cleanup();
      resolve({ success: true });
    }, 2500);
  });
}

function openMailtoFallback(payload, subject) {
  const lines = [
    "Name: " + (payload.full_name || "—"),
    "Email: " + (payload.email || "—"),
    "Phone: " + (payload.phone || "—"),
    "Interested In: " + (payload.service || "—"),
    "Type: " + (payload.form_type || "—"),
    "",
    payload.message || "",
  ];
  const mailto =
    "mailto:" +
    CONTACT_EMAIL +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(lines.join("\n"));
  window.location.href = mailto;
}

/* ============================================
   8. Contact form validation + submit
   ============================================ */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const wrap = document.getElementById("contact-form-wrap");
  if (!form || !wrap) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearContactErrors();

    const data = {
      full_name: form.full_name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      service: form.service.value,
      message: form.message.value.trim(),
      form_type: "Consultation Enquiry",
    };

    let valid = true;

    if (!data.full_name) {
      showFieldError("full-name", "Please enter your full name.");
      valid = false;
    }

    if (!data.email) {
      showFieldError("email", "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(data.email)) {
      showFieldError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!data.phone) {
      showFieldError("phone", "Please enter your phone / WhatsApp number.");
      valid = false;
    }

    if (!data.service) {
      showFieldError("service", "Please select what you are interested in.");
      valid = false;
    }

    if (!valid) return;

    const submitBtn = document.getElementById("contact-submit");
    const formError = document.getElementById("contact-form-error");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    formError.hidden = true;

    try {
      const result = await sendEnquiryEmail(data);
      showContactSuccess(wrap, data.full_name, result);
      sessionStorage.removeItem(SERVICE_STORAGE_KEY);
    } catch (err) {
      console.error(err);
      formError.hidden = false;
      formError.innerHTML =
        'Something went wrong. Please email Nehha directly at <a href="mailto:' +
        CONTACT_EMAIL +
        '">' +
        CONTACT_EMAIL +
        "</a> or WhatsApp <a href=\"https://wa.me/918595303475\">+91 85953 03475</a>.";
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Enquiry";
    }
  });
}

function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + "-error");
  if (input) input.classList.add("is-invalid");
  if (error) error.textContent = message;
}

function clearContactErrors() {
  ["full-name", "email", "phone", "service"].forEach((id) => {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "-error");
    if (input) input.classList.remove("is-invalid");
    if (error) error.textContent = "";
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showContactSuccess(wrap, name, result) {
  const firstName = name.split(" ")[0] || "there";
  let detail = "Your enquiry has been sent. Nehha will get back to you within 24 hours.";

  if (result && result.needsActivation) {
    detail =
      "Almost there — FormSubmit sent an <strong>activation email</strong> to <strong>" +
      escapeHtml(CONTACT_EMAIL) +
      "</strong>. Open it and click <strong>Activate Form</strong> (check Spam too). After that, all enquiries will arrive in that inbox.";
  } else if (result && result.fallback === "mailto") {
    detail =
      "Your email app should have opened with the enquiry ready to send to <strong>" +
      escapeHtml(CONTACT_EMAIL) +
      "</strong>. Please tap Send if it hasn’t gone through yet.";
  }

  wrap.innerHTML = `
    <div class="contact-success" role="status" aria-live="polite">
      <div class="contact-success__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h3>Thank you, ${escapeHtml(firstName)}.</h3>
      <p>${detail}</p>
    </div>
  `;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================
   9. Lead magnet email capture
   ============================================ */
function initLeadMagnet() {
  const form = document.getElementById("lead-magnet-form");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("lead-email");
    const errorEl = document.getElementById("lead-email-error");
    const statusEl = document.getElementById("lead-status");
    const email = emailInput.value.trim();

    errorEl.textContent = "";
    statusEl.textContent = "";
    statusEl.className = "form-status";
    emailInput.classList.remove("is-invalid");

    if (!email) {
      errorEl.textContent = "Please enter your email.";
      emailInput.classList.add("is-invalid");
      return;
    }
    if (!isValidEmail(email)) {
      errorEl.textContent = "Please enter a valid email.";
      emailInput.classList.add("is-invalid");
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Sending…";

    try {
      await sendEnquiryEmail({
        email,
        full_name: "",
        phone: "",
        service: "Free Mulank Guide",
        message: "",
        form_type: "Lead Magnet Signup",
      });
      statusEl.textContent = "Thank you! Check your inbox for the free guide.";
      statusEl.classList.add("form-status--success");
      form.reset();
    } catch (err) {
      console.error(err);
      statusEl.innerHTML =
        'Unable to send. Please email <a href="mailto:' +
        CONTACT_EMAIL +
        '">' +
        CONTACT_EMAIL +
        "</a>.";
      statusEl.classList.add("form-status--error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Get Free Guide";
    }
  });
}

/* ---------- Footer year ---------- */
function initFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) el.textContent = String(new Date().getFullYear());
}
