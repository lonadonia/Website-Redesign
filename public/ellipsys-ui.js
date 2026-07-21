(() => {
  "use strict";

  const siteChrome = document.querySelector("[data-site-chrome]");
  const mobileToggle = document.querySelector("[data-mobile-toggle]");
  const mobileNavigation = document.getElementById("mobile-navigation");
  const mobileBackdrop = document.querySelector("[data-mobile-backdrop]");

  const closeDesktopMenus = (except = null) => {
    document.querySelectorAll(".desktop-nav__group.is-open").forEach((group) => {
      if (group === except) return;
      group.classList.remove("is-open");
      group.querySelector("[data-dropdown-trigger]")?.setAttribute("aria-expanded", "false");
    });
  };

  const setMobileMenu = (open) => {
    if (!mobileToggle || !mobileNavigation || !mobileBackdrop) return;
    mobileNavigation.hidden = !open;
    mobileBackdrop.hidden = !open;
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", open);
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-mobile-toggle]")) {
      setMobileMenu(mobileToggle?.getAttribute("aria-expanded") !== "true");
      return;
    }

    if (target.closest("[data-mobile-backdrop]")) {
      setMobileMenu(false);
      mobileToggle?.focus();
      return;
    }

    const dropdownTrigger = target.closest("[data-dropdown-trigger]");
    if (dropdownTrigger) {
      const group = dropdownTrigger.closest(".desktop-nav__group");
      if (!group) return;
      const willOpen = !group.classList.contains("is-open");
      closeDesktopMenus(group);
      group.classList.toggle("is-open", willOpen);
      dropdownTrigger.setAttribute("aria-expanded", String(willOpen));
      return;
    }

    if (target.closest("#mobile-navigation a")) setMobileMenu(false);
    if (siteChrome && !siteChrome.contains(target)) closeDesktopMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const mobileWasOpen = mobileToggle?.getAttribute("aria-expanded") === "true";
    setMobileMenu(false);
    closeDesktopMenus();
    if (mobileWasOpen) mobileToggle?.focus();
  });

  document.querySelectorAll("[data-callback-form]").forEach((form) => {
    const confirmation = form.parentElement?.querySelector("[data-form-confirmation]");
    const fields = {
      firstName: {
        control: form.querySelector("[name='firstName']"),
        error: form.querySelector("#callback-name-error"),
        invalid: (control) => control.value.trim().length < 2,
      },
      email: {
        control: form.querySelector("[name='email']"),
        error: form.querySelector("#callback-email-error"),
        invalid: (control) => !/^\S+@\S+\.\S+$/.test(control.value),
      },
      phone: {
        control: form.querySelector("[name='phone']"),
        error: form.querySelector("#callback-phone-error"),
        invalid: (control) => control.value.replace(/\D/g, "").length < 7,
      },
      topic: {
        control: form.querySelector("[name='topic']"),
        error: form.querySelector("#callback-topic-error"),
        invalid: (control) => !control.value,
      },
      consent: {
        control: form.querySelector("[name='consent']"),
        error: form.querySelector("#callback-consent-error"),
        invalid: (control) => !control.checked,
        description: "callback-consent-note",
      },
    };

    const showError = (field, invalid) => {
      if (!field.control || !field.error) return;
      field.control.setAttribute("aria-invalid", String(invalid));
      field.error.hidden = !invalid;
      const descriptions = [field.description, invalid ? field.error.id : null].filter(Boolean);
      if (descriptions.length) field.control.setAttribute("aria-describedby", descriptions.join(" "));
      else field.control.removeAttribute("aria-describedby");
    };

    Object.values(fields).forEach((field) => {
      const clear = () => showError(field, false);
      field.control?.addEventListener("input", clear);
      field.control?.addEventListener("change", clear);
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const invalidFields = Object.values(fields).filter((field) => field.control && field.invalid(field.control));
      Object.values(fields).forEach((field) => showError(field, invalidFields.includes(field)));
      if (invalidFields.length) {
        invalidFields[0].control?.focus();
        return;
      }
      form.hidden = true;
      if (confirmation) {
        confirmation.hidden = false;
        confirmation.focus();
      }
    });

    confirmation?.querySelector("[data-form-reset]")?.addEventListener("click", () => {
      form.reset();
      Object.values(fields).forEach((field) => showError(field, false));
      confirmation.hidden = true;
      form.hidden = false;
      fields.firstName.control?.focus();
    });
  });
})();
