/* MadeByMyst script.js
   Plain JavaScript, no libraries. Every page works without it; this adds the
   theme switch, the lines that slide under the menu and the tabs, the ripple
   where you press, parts of the page rising into view, the work carousel, the
   project list, the copy button and the contact form. Anyone who has asked
   their device for less motion gets all of it without the movement. */

(function () {
  "use strict";

  const doc = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

  // runs a change as a smooth cross-fade where the browser can, or at once
  function smoothly(change) {
    if (calm || !document.startViewTransition) {
      change();
      return;
    }
    doc.classList.add("vt-local");
    document.startViewTransition(change).finished.finally(() => doc.classList.remove("vt-local"));
  }

  /* ------------------------------------------------------------ the theme */

  const systemLight = matchMedia("(prefers-color-scheme: light)");

  function isLight() {
    const chosen = doc.getAttribute("data-theme");
    return chosen ? chosen === "light" : systemLight.matches;
  }

  function showTheme() {
    const light = isLight();
    $$("[data-theme-toggle]").forEach((button) => {
      $(".i", button).textContent = light ? "dark_mode" : "light_mode";
      const label = light ? "Switch to the dark theme" : "Switch to the light theme";
      button.setAttribute("aria-label", label);
      button.title = label;
    });
    // the phone's address bar takes the page's colour
    const bg = getComputedStyle(document.body).backgroundColor;
    $$('meta[name="theme-color"]').forEach((meta) => {
      meta.dataset.system ??= meta.content;
      meta.content = doc.hasAttribute("data-theme") ? bg : meta.dataset.system;
    });
  }

  // picking the theme your system already uses goes back to following the system
  function toggleTheme(button) {
    const next = isLight() ? "dark" : "light";
    smoothly(() => {
      try {
        if ((next === "light") === systemLight.matches) {
          doc.removeAttribute("data-theme");
          localStorage.removeItem("mbm-theme");
        } else {
          doc.setAttribute("data-theme", next);
          localStorage.setItem("mbm-theme", next);
        }
      } catch (e) {
        doc.setAttribute("data-theme", next);
      }
      showTheme();
    });
    button.classList.remove("turning");
    void button.offsetWidth;
    button.classList.add("turning");
  }

  $$("[data-theme-toggle]").forEach((button) => button.addEventListener("click", () => toggleTheme(button)));
  systemLight.addEventListener("change", showTheme);
  showTheme();

  /* ------------------------------------------- a line under the header */

  const top = $(".top");
  const onScroll = () => top && top.classList.toggle("scrolled", window.scrollY > 4);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------- a ripple wherever you press */

  document.addEventListener("pointerdown", (event) => {
    if (calm || event.button !== 0) return;
    const host = event.target.closest(".btn, .icon-btn, .tab, .ld-list a, a.way, .faq summary");
    if (!host || host.disabled) return;
    const box = host.getBoundingClientRect();
    const size = Math.hypot(box.width, box.height) * 2;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = event.clientX - box.left - size / 2 + "px";
    ripple.style.top = event.clientY - box.top - size / 2 + "px";
    host.append(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });

  /* ------------------------------ a line that slides under a row of links */

  // places the line under one item; the CSS springs it from where it was
  function placeInk(ink, item) {
    if (!ink || !item) return;
    ink.style.setProperty("--x", item.offsetLeft + 10 + "px");
    ink.style.setProperty("--w", Math.max(0, item.offsetWidth - 20) + "px");
  }

  const nav = $(".nav");
  const navInk = $(".nav-ink");
  if (nav && navInk) {
    const current = $("a[aria-current='page']", nav);
    const rest = () => {
      placeInk(navInk, current);
      navInk.classList.toggle("ready", Boolean(current));
    };
    $$("a", nav).forEach((a) => {
      a.addEventListener("pointerenter", () => {
        placeInk(navInk, a);
        navInk.classList.add("ready");
      });
      a.addEventListener("focus", () => {
        placeInk(navInk, a);
        navInk.classList.add("ready");
      });
    });
    nav.addEventListener("pointerleave", rest);
    nav.addEventListener("focusout", (e) => !nav.contains(e.relatedTarget) && rest());
    addEventListener("resize", rest);
    if (document.fonts) document.fonts.ready.then(rest);
    rest();
  }

  /* ---------------------------------------- tabs: one kind of site at a time */

  $$("[role='tablist']").forEach((list) => {
    const tabs = $$("[role='tab']", list);
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const ink = $(".tab-ink", list);
    let current = 0;

    function select(index, focus) {
      const changed = index !== current;
      current = index;
      tabs.forEach((tab, n) => {
        const on = n === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[n].hidden = !on;
      });
      placeInk(ink, tabs[index]);
      if (changed && !calm) {
        const panel = panels[index];
        panel.classList.remove("entering");
        void panel.offsetWidth;
        panel.classList.add("entering");
      }
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, n) => {
      tab.addEventListener("click", () => select(n, false));
      tab.addEventListener("keydown", (event) => {
        const keys = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in keys)) return;
        event.preventDefault();
        select((keys[event.key] + tabs.length) % tabs.length, true);
      });
    });
    addEventListener("resize", () => placeInk(ink, tabs[current]));
    if (document.fonts) document.fonts.ready.then(() => placeInk(ink, tabs[current]));
    select(0, false);
  });

  /* ------------------------------------------------- the work carousel */

  $$("[data-carousel]").forEach((controls) => {
    const track = document.getElementById(controls.getAttribute("data-carousel"));
    if (!track) return;
    const [prev, next] = $$("button", controls);
    const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 16 : 300);

    function update() {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    }

    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: calm ? "auto" : "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: calm ? "auto" : "smooth" }));
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  });

  /* ------------------------------ the work page: a list, and the one you picked */

  const picker = $("[data-picker]");
  if (picker) {
    const links = $$("a", picker);
    const projects = $$(".project");
    const wide = matchMedia("(min-width: 900px)");

    function show(id) {
      const index = Math.max(0, projects.findIndex((p) => p.id === id));
      projects.forEach((p, n) => p.classList.toggle("is-shown", n === index));
      links.forEach((a, n) => a.setAttribute("aria-current", String(n === index)));
      return projects[index];
    }

    links.forEach((a) =>
      a.addEventListener("click", (event) => {
        const id = a.hash.slice(1);
        if (wide.matches) {
          // side by side: the picture and words swap in place
          event.preventDefault();
          history.replaceState(null, "", "#" + id);
          if (a.getAttribute("aria-current") !== "true") smoothly(() => show(id));
        } else {
          show(id);
        }
      })
    );
    addEventListener("hashchange", () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
  }

  /* --------------------- common questions: answers slide open and shut */

  const questions = $$(".faq details");
  if (questions.length && !calm) {
    const timing = { duration: 480, easing: "cubic-bezier(0.2, 0, 0, 1)" };

    // the script keeps one answer open at a time itself, so each can close smoothly
    questions.forEach((d) => d.removeAttribute("name"));

    function open(d) {
      const answer = $(".answer", d);
      // clicked again while it was still closing: stop closing and open it back up
      if (d.shutting) {
        d.shutting.cancel();
        d.shutting = null;
        d.classList.remove("closing");
      }
      d.open = true;
      answer.animate([{ height: "0px" }, { height: answer.scrollHeight + "px" }], timing);
    }

    function close(d) {
      const answer = $(".answer", d);
      d.classList.add("closing");
      const shut = answer.animate(
        [{ height: answer.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }],
        { ...timing, duration: 360 }
      );
      d.shutting = shut;
      shut.onfinish = () => {
        d.shutting = null;
        d.open = false;
        d.classList.remove("closing");
      };
    }

    questions.forEach((d) => {
      $("summary", d).addEventListener("click", (event) => {
        event.preventDefault();
        if (d.open && !d.classList.contains("closing")) {
          close(d);
          return;
        }
        questions.forEach((other) => other !== d && other.open && !other.classList.contains("closing") && close(other));
        open(d);
      });
    });
  }

  /* ------------------------------------------------ rising into view */

  // the members of a group come in one after another
  $$("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((child, n) => {
      child.classList.add("reveal");
      child.style.setProperty("--delay", Math.min(n, 8) * 70 + "ms");
    });
  });

  const reveals = $$(".reveal");
  if (!calm && "IntersectionObserver" in window && reveals.length) {
    // whatever is already on screen stays where it is; the rest waits below
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.9) el.classList.add("in");
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach((el) => !el.classList.contains("in") && observer.observe(el));
    doc.classList.add("motion");
  }

  /* --------------------------------------------------- copy the email */

  $$("[data-copy]").forEach((button) => {
    const icon = $(".i", button);
    const label = button.getAttribute("aria-label");
    const status = $("[data-copy-status]");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.getAttribute("data-copy"));
      } catch (e) {
        return;
      }
      icon.textContent = "check";
      button.setAttribute("aria-label", "Copied");
      if (status) status.textContent = "Email address copied";
      setTimeout(() => {
        icon.textContent = "content_copy";
        button.setAttribute("aria-label", label);
        if (status) status.textContent = "";
      }, 1600);
    });
  });

  /* --------------------------- the contact form, sent through FormSubmit */

  const form = $(".contact-form");
  if (form) {
    const status = $(".form-status", form);

    function say(kind, text) {
      status.className = "form-status is-" + kind;
      status.textContent = "";
      const icon = document.createElement("span");
      icon.className = "i";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = kind === "success" ? "check_circle" : "error";
      const words = document.createElement("span");
      words.textContent = text;
      status.append(icon, words);
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const button = $('button[type="submit"]', form);
      const label = $(".btn-label", button);
      const original = label.textContent;
      button.disabled = true;
      label.textContent = "Sending…";
      status.className = "form-status";
      status.textContent = "";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        const result = await response.json();
        if (!response.ok || String(result.success) !== "true") throw new Error("not accepted");
        form.reset();
        say("success", "Thank you! Your message is on its way. I'll reply soon.");
      } catch (e) {
        say("error", "Sorry, that didn't send. Please try again, or email me at mystique20084589@gmail.com.");
      } finally {
        button.disabled = false;
        label.textContent = original;
      }
    });
  }

  /* ------------------- my real name, on "Myst.": Escape hides it again */

  const who = $(".who");
  if (who) {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") who.classList.add("tip-off");
    });
    // it can show again once you've moved away and come back
    const reset = () => who.classList.remove("tip-off");
    who.addEventListener("pointerleave", reset);
    who.addEventListener("blur", reset);
  }

  /* ------------------------------------- keep the copyright year current */

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
