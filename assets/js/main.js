/* ==========================================================================
   TRUSS Launch Website — Vanilla JS Interactions (Zero Framework)
   Handles: mobile drawer, collapsed FAQ accordion, placeholder Play CTA
   notice, and client-side form validation for Delete Account & Contact.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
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
     2. Accessible FAQ Accordion (Collapsed by Default)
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

    // Ensure collapsed initial state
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
     3. Google Play Placeholder Link Notice
     Prevents dead # jump while keeping links ready for campaign-tagged URLs.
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
          "Google Play link placeholder — campaign-tagged Play Store URL will be connected at launch."
        );
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Validated Placeholder Forms (Delete Account & Contact)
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
            "Placeholder submission recorded locally. Before launch, connect this form's action to your account-deletion support workflow ([PLACEHOLDER: privacy@domain.com]).";
        } else {
          statusBox.textContent =
            "Placeholder message recorded locally. Before launch, connect this form's action to your support inbox ([PLACEHOLDER: support@domain.com]).";
        }
      }

      form.reset();
    });
  });
})();
