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
     3. Interactive Benefit Cards (Hover on Desktop, Tap/Keyboard Toggle on Touch)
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
