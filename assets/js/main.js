/* ==========================================================================
   TRUSS Launch Website - Vanilla JS Interactions (Zero Framework)
   Handles: scroll reveals, mobile drawer, benefit card tap-to-open,
   interactive photo stacks, Mobile App preview tabs, FAQ accordion,
   placeholder store notices, and validated forms.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  /* ------------------------------------------------------------------------
     1. Scroll Reveal Animations (IntersectionObserver with Safe Fallback)
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll("[data-reveal]");

  if (revealNodes.length > 0) {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-revealed"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );

      revealNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          node.classList.add("is-revealed");
        } else {
          revealObserver.observe(node);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     1B. Cursor-Led Brand Gradient Tracking (Smooth RAF Lerp + Glass Effect)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && document.body) {
    const ambientLayer = document.createElement("div");
    ambientLayer.className = "cursor-ambient-layer";
    ambientLayer.setAttribute("aria-hidden", "true");
    document.body.appendChild(ambientLayer);
    document.body.classList.add("has-cursor-glow");

    let targetX = window.innerWidth * 0.72;
    let targetY = window.innerHeight * 0.28;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const renderCursorGlow = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      document.body.style.setProperty("--cursor-x", `${currentX.toFixed(1)}px`);
      document.body.style.setProperty("--cursor-y", `${currentY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.35 || Math.abs(targetY - currentY) > 0.35) {
        rafId = window.requestAnimationFrame(renderCursorGlow);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!rafId) {
          rafId = window.requestAnimationFrame(renderCursorGlow);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     1C. Sticky Scroll-Progress How It Works (01 -> 02 -> 03 Loading Bar)
     ------------------------------------------------------------------------ */
  const howSection = document.querySelector("[data-how-section]");
  const howRunway = document.querySelector("[data-how-runway]");

  if (howSection && howRunway) {
    const stepCards = Array.from(howSection.querySelectorAll("[data-how-step]"));
    const milestoneBtns = Array.from(howSection.querySelectorAll("[data-how-milestone]"));
    const readoutEl = howSection.querySelector("[data-how-readout]");

    const setStepState = (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      howSection.style.setProperty("--how-progress", clamped.toFixed(4));

      // Thresholds: 01 unlocks immediately (0..1), 02 at 0.34, 03 at 0.70
      const activeStep = clamped >= 0.7 ? 3 : clamped >= 0.34 ? 2 : 1;

      stepCards.forEach((card, idx) => {
        const stepNum = idx + 1;
        const unlocked = stepNum <= activeStep;
        const isCurrent = stepNum === activeStep;
        card.classList.toggle("is-unlocked", unlocked);
        card.classList.toggle("is-current", isCurrent);

        const statusEl = card.querySelector("[data-step-status]");
        if (statusEl) {
          if (stepNum < activeStep) {
            statusEl.textContent = "Complete";
          } else if (isCurrent) {
            statusEl.textContent = "Active";
          } else {
            statusEl.textContent = "Scroll to unlock";
          }
        }
      });

      milestoneBtns.forEach((btn, idx) => {
        const stepNum = idx + 1;
        btn.classList.toggle("is-reached", stepNum <= activeStep);
        btn.classList.toggle("is-current", stepNum === activeStep);
        btn.setAttribute("aria-pressed", String(stepNum === activeStep));
      });

      if (readoutEl) {
        readoutEl.textContent = `0${activeStep} / 03`;
      }
    };

    const isDesktopSticky = () =>
      window.innerWidth >= 960 && !prefersReducedMotion;

    const updateHowOnScroll = () => {
      if (!isDesktopSticky()) {
        howRunway.classList.remove("is-scroll-bound");
        setStepState(1);
        return;
      }

      howRunway.classList.add("is-scroll-bound");
      const rect = howRunway.getBoundingClientRect();
      const headerHeight = 72;
      const scrollableDistance = Math.max(1, rect.height - (window.innerHeight - headerHeight));
      const scrolled = Math.max(0, headerHeight - rect.top);
      const ratio = scrolled / scrollableDistance;
      // Add a small baseline fill (0.12) once in view so Step 01 feels immediately alive
      const visualProgress = rect.top > window.innerHeight * 0.85 ? 0.08 : Math.max(0.14, Math.min(1, ratio));
      setStepState(visualProgress);
    };

    milestoneBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        if (!isDesktopSticky()) {
          setStepState(idx === 0 ? 0.18 : idx === 1 ? 0.52 : 1);
          return;
        }
        const rect = howRunway.getBoundingClientRect();
        const runwayTop = window.scrollY + rect.top - 72;
        const scrollableDistance = Math.max(1, rect.height - (window.innerHeight - 72));
        const targetFraction = idx === 0 ? 0.08 : idx === 1 ? 0.52 : 0.96;
        window.scrollTo({
          top: runwayTop + scrollableDistance * targetFraction,
          behavior: "smooth",
        });
      });
    });

    let howTicking = false;
    const onScrollOrResize = () => {
      if (!howTicking) {
        howTicking = true;
        window.requestAnimationFrame(() => {
          updateHowOnScroll();
          howTicking = false;
        });
      }
    };

    updateHowOnScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileDrawer = document.querySelector("[data-mobile-drawer]");

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    const openDrawer = () => {
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Benefit Cards & Category Hover Cards (Touch/Keyboard Toggle)
     ------------------------------------------------------------------------ */
  const benefitCards = document.querySelectorAll("[data-benefit-card]");

  benefitCards.forEach((card) => {
    card.addEventListener("click", () => {
      const isExpanded = card.classList.toggle("is-expanded");
      card.setAttribute("aria-expanded", String(isExpanded));
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const isExpanded = card.classList.toggle("is-expanded");
        card.setAttribute("aria-expanded", String(isExpanded));
      }
    });
  });

  const categoryCards = document.querySelectorAll("[data-category-card]");
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasActive = card.classList.contains("is-active");
      categoryCards.forEach((other) => other.classList.remove("is-active"));
      if (!wasActive) {
        card.classList.add("is-active");
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Interactive Stacked Photo Collages (Community Page)
     Clicking the stack or its next button brings the next photo to the top.
     ------------------------------------------------------------------------ */
  const stackWrappers = document.querySelectorAll("[data-photo-stack-wrapper]");

  stackWrappers.forEach((wrapper) => {
    const stack = wrapper.querySelector("[data-photo-stack]");
    const nextBtn = wrapper.querySelector("[data-stack-next]");
    const counter = wrapper.querySelector("[data-stack-counter]");
    if (!stack) return;

    const cards = Array.from(stack.querySelectorAll("[data-stack-card]"));
    if (cards.length <= 1) return;

    let activeIndex = 0;

    const renderStack = () => {
      cards.forEach((card, idx) => {
        const pos = (idx - activeIndex + cards.length) % cards.length;
        card.setAttribute("data-stack-pos", String(Math.min(pos, 3)));
        card.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
      });
      if (counter) {
        counter.textContent = `${activeIndex + 1} / ${cards.length}`;
      }
    };

    const advanceStack = () => {
      activeIndex = (activeIndex + 1) % cards.length;
      renderStack();
    };

    renderStack();

    stack.addEventListener("click", advanceStack);
    stack.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        advanceStack();
      }
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", advanceStack);
    }
  });

  /* ------------------------------------------------------------------------
     5. Interactive Mobile App Preview Tabs (Mobile App Page)
     ------------------------------------------------------------------------ */
  const appTabGroups = document.querySelectorAll("[data-app-tabs]");

  appTabGroups.forEach((group) => {
    const tabs = Array.from(group.querySelectorAll("[data-app-tab]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("aria-controls");
        tabs.forEach((other) => {
          const isCurrent = other === tab;
          other.setAttribute("aria-selected", String(isCurrent));
          const paneId = other.getAttribute("aria-controls");
          const pane = paneId ? document.getElementById(paneId) : null;
          if (pane) {
            pane.hidden = !isCurrent;
          }
        });
        if (targetId) {
          const activePane = document.getElementById(targetId);
          if (activePane) activePane.hidden = false;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Accessible FAQ Accordion (Collapsed by Default + Hash Deep-Link)
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll("[data-faq-trigger]");

  const openFaqFromHash = () => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target) return;
    const item = target.closest(".faq-item");
    if (!item) return;
    const trigger = item.querySelector("[data-faq-trigger]");
    const panelId = trigger ? trigger.getAttribute("aria-controls") : null;
    const panel = panelId ? document.getElementById(panelId) : null;
    if (trigger && panel) {
      trigger.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    }
  };

  faqTriggers.forEach((trigger) => {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    trigger.setAttribute("aria-expanded", "false");
    panel.hidden = true;

    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  openFaqFromHash();
  window.addEventListener("hashchange", openFaqFromHash);

  /* ------------------------------------------------------------------------
     7. Store Placeholder Link Notice (Google Play & Apple App Store)
     ------------------------------------------------------------------------ */
  let toastEl = null;
  let toastTimer = null;

  const ensureToast = () => {
    if (toastEl) return toastEl;
    toastEl = document.createElement("div");
    toastEl.className = "truss-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");

    const message = document.createElement("span");
    message.setAttribute("data-toast-message", "");

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "truss-toast-close";
    closeBtn.setAttribute("aria-label", "Dismiss notice");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", () => {
      toastEl.classList.remove("is-visible");
    });

    toastEl.appendChild(message);
    toastEl.appendChild(closeBtn);
    document.body.appendChild(toastEl);
    return toastEl;
  };

  const showToast = (text) => {
    const toast = ensureToast();
    const messageEl = toast.querySelector("[data-toast-message]");
    if (messageEl) {
      messageEl.textContent = text;
    }
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 5000);
  };

  document.querySelectorAll("[data-play-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        showToast(
          "Google Play link placeholder: campaign-tagged Play Store URL will be connected at launch."
        );
      }
    });
  });

  document.querySelectorAll("[data-appstore-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        showToast(
          "App Store link placeholder: campaign-tagged Apple App Store URL will be connected at launch."
        );
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Validated Placeholder Forms (Delete Account & Contact)
     ------------------------------------------------------------------------ */
  const forms = document.querySelectorAll("[data-truss-form]");

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  forms.forEach((form) => {
    const statusBox = form.querySelector("[data-form-status]");
    const formType = form.getAttribute("data-truss-form");

    const clearFieldError = (input) => {
      input.removeAttribute("aria-invalid");
      const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
      if (errorEl) {
        errorEl.textContent = "";
      }
    };

    const setFieldError = (input, message) => {
      input.setAttribute("aria-invalid", "true");
      const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
      if (errorEl) {
        errorEl.textContent = message;
      }
    };

    form.querySelectorAll("input, textarea, select").forEach((input) => {
      input.addEventListener("input", () => clearFieldError(input));
      input.addEventListener("change", () => clearFieldError(input));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let hasError = false;
      let firstInvalid = null;

      form.querySelectorAll("[required]").forEach((field) => {
        clearFieldError(field);

        if (field.type === "checkbox") {
          if (!field.checked) {
            setFieldError(field, "Please confirm this requirement before continuing.");
            hasError = true;
            if (!firstInvalid) firstInvalid = field;
          }
          return;
        }

        const value = field.value.trim();
        if (!value) {
          setFieldError(field, "This field is required.");
          hasError = true;
          if (!firstInvalid) firstInvalid = field;
          return;
        }

        if (field.type === "email" && !isValidEmail(value)) {
          setFieldError(field, "Enter a valid email address.");
          hasError = true;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (hasError) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = "form-status is-error";
          statusBox.textContent = "Please review the highlighted fields and try again.";
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = "form-status is-success";
        if (formType === "delete-account") {
          statusBox.textContent =
            "Placeholder submission recorded locally. Before launch, connect this form action to your account deletion support workflow ([PLACEHOLDER: privacy@domain.com]).";
        } else {
          statusBox.textContent =
            "Placeholder message recorded locally. Before launch, connect this form action to your support inbox ([PLACEHOLDER: support@domain.com]).";
        }
      }

      form.reset();
    });
  });
})();
