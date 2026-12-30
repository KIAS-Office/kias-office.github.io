/**
 * KIAS website — behaviour
 * Everything here is an enhancement: every page is readable and every link works without it.
 * No libraries. Sections: menu, language switch, dialogs, videos, news filter,
 * service list highlight, consultation form.
 */
(function () {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const $ = (selector, scope) => (scope || doc).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || doc).querySelectorAll(selector));

  /* ------------------------------------------------------------------ Menu
     One menu, two shapes: a full-screen sheet on phones and tablets, a panel
     that drops from the header on wide screens (it also opens on hover there). */
  (function menu() {
    const header = $('[data-header]');
    const toggle = $('[data-menu-toggle]');
    const panel = $('[data-menu]');
    const nav = $('[data-primary-nav]');
    if (!header || !toggle || !panel) return;

    const label = $('[data-menu-label]', toggle);
    const wide = window.matchMedia('(min-width: 1100px)');
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const behind = $$('main, .site-footer, .action-bar');
    let openTimer = 0;
    let closeTimer = 0;

    const isOpen = () => header.classList.contains('is-menu-open');

    function setOpen(open) {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      header.classList.toggle('is-menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
      // On small screens the sheet covers the page: stop the page behind from scrolling or taking focus.
      const covering = open && !wide.matches;
      root.classList.toggle('is-menu-locked', covering);
      behind.forEach((element) => {
        element.inert = covering;
      });
    }

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    doc.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    doc.addEventListener('click', (event) => {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });

    // Following a link inside the menu closes it (matters for links to the current page).
    panel.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    // Wide screens with a mouse: open on hover over the main menu, close on leaving the header.
    if (nav) {
      nav.addEventListener('mouseenter', () => {
        if (!wide.matches || !hover.matches) return;
        clearTimeout(closeTimer);
        openTimer = setTimeout(() => setOpen(true), 140);
      });
    }
    header.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    header.addEventListener('mouseleave', () => {
      clearTimeout(openTimer);
      if (wide.matches && hover.matches && isOpen()) closeTimer = setTimeout(() => setOpen(false), 240);
    });

    wide.addEventListener('change', () => setOpen(false));
  })();

  /* ------------------------------------------------------- Language switch
     Keep the reader at the same section when switching language. */
  $$('[data-lang-switch]').forEach((link) => {
    link.addEventListener('click', () => {
      if (location.hash) link.href = link.href.split('#')[0] + location.hash;
    });
  });

  /* ---------------------------------------------------------------- Dialogs */
  $$('[data-dialog-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = doc.getElementById(button.dataset.dialogOpen);
      if (dialog && dialog.showModal) dialog.showModal();
    });
  });

  $$('dialog').forEach((dialog) => {
    // A click on the dimmed area around the panel closes the dialog.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    $$('[data-dialog-close]', dialog).forEach((button) => {
      button.addEventListener('click', () => dialog.close());
    });
  });

  /* ----------------------------------------------------------------- Videos
     Each video button carries data-youtube (a YouTube id) or data-file (a video file).
     With neither, the dialog says the video is being prepared. */
  (function videos() {
    const dialog = $('#video-dialog');
    if (!dialog || !dialog.showModal) return;
    const player = $('[data-video-player]', dialog);
    const title = $('#video-dialog-title');

    $$('[data-video]').forEach((button) => {
      button.addEventListener('click', () => {
        const { youtube, file } = button.dataset;
        title.textContent = button.dataset.title || '';
        player.textContent = '';

        if (youtube) {
          const frame = doc.createElement('iframe');
          frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtube)}?autoplay=1&rel=0`;
          frame.title = button.dataset.title || '';
          frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
          frame.allowFullscreen = true;
          player.appendChild(frame);
        } else if (file) {
          const video = doc.createElement('video');
          video.src = file;
          video.controls = true;
          video.autoplay = true;
          video.playsInline = true;
          player.appendChild(video);
        } else {
          const note = doc.createElement('p');
          note.textContent = dialog.dataset.comingSoon || '';
          player.appendChild(note);
        }
        dialog.showModal();
      });
    });

    // Remove the player on close so the video stops.
    dialog.addEventListener('close', () => {
      player.textContent = '';
    });
  })();

  /* ------------------------------------------------------------ News filter
     Buttons show one board at a time. The address follows (news.html#laws),
     so menu links and shared links open the right board. */
  (function newsFilter() {
    const group = $('[data-filter]');
    if (!group) return;
    const buttons = $$('[data-filter-value]', group);
    const rows = $$('[data-filter-list] [data-category]');
    const empty = $('[data-filter-empty]');

    function apply(value, updateAddress) {
      const known = buttons.some((button) => button.dataset.filterValue === value) ? value : 'all';
      let shown = 0;
      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.filterValue === known));
      });
      rows.forEach((row) => {
        const show = known === 'all' || row.dataset.category === known;
        row.hidden = !show;
        if (show) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
      if (updateAddress) {
        history.replaceState(null, '', known === 'all' ? location.pathname + location.search : `#${known}`);
      }
    }

    buttons.forEach((button) => {
      button.addEventListener('click', () => apply(button.dataset.filterValue, true));
    });
    const fromAddress = () => apply(location.hash.slice(1) || 'all', false);
    window.addEventListener('hashchange', fromAddress);
    fromAddress();
  })();

  /* ---------------------------------------------- Service list: mark current */
  (function scrollSpy() {
    const list = $('[data-scrollspy]');
    if (!list || !('IntersectionObserver' in window)) return;
    const links = $$('a[href^="#"]', list);
    const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.removeAttribute('aria-current'));
          byId.get(entry.target.id).setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    byId.forEach((link, id) => {
      const section = doc.getElementById(id);
      if (section) observer.observe(section);
    });
  })();

  /* ------------------------------------------------------ Consultation form
     Checks the required answers, then either posts to the address in
     content/site.js (form.endpoint) or, when none is set, opens the visitor's
     mail app with the answers filled in. */
  (function consultationForm() {
    const form = $('[data-form]');
    if (!form) return;
    const text = form.dataset;
    const status = $('[data-form-status]', form);
    const required = $$('[required]', form);

    // services.html links here with ?service=…, which selects that service.
    const wanted = new URLSearchParams(location.search).get('service');
    const serviceField = form.elements.service;
    if (wanted && serviceField && Array.from(serviceField.options).some((option) => option.value === wanted)) {
      serviceField.value = wanted;
    }

    const errorBox = (field) => doc.getElementById((field.getAttribute('aria-describedby') || '').split(' ')[0]);

    function messageFor(field) {
      if (field.name === 'consent') return text.msgConsent;
      if (field.validity.typeMismatch) return text.msgEmail;
      return field.tagName === 'SELECT' ? text.msgSelect : text.msgRequired;
    }

    function check(field) {
      const valid = field.checkValidity();
      const box = errorBox(field);
      if (valid) field.removeAttribute('aria-invalid');
      else field.setAttribute('aria-invalid', 'true');
      if (box) {
        box.textContent = valid ? '' : messageFor(field);
        box.hidden = valid;
      }
      return valid;
    }

    function say(message, isError) {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('is-error', Boolean(isError));
    }

    // Once a field has been flagged, re-check it as the visitor corrects it.
    required.forEach((field) => {
      const recheck = () => {
        if (field.hasAttribute('aria-invalid')) check(field);
      };
      field.addEventListener('input', recheck);
      field.addEventListener('change', recheck);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const invalid = required.filter((field) => !check(field));
      if (invalid.length) {
        say(text.msgSummary, true);
        invalid[0].focus();
        return;
      }
      if (form.elements.website && form.elements.website.value) return; // filled by a robot

      if (text.endpoint) {
        const data = new FormData(form);
        data.delete('website');
        say(text.msgSending);
        try {
          const response = await fetch(text.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!response.ok) throw new Error(String(response.status));
          form.reset();
          say(text.msgSent);
        } catch (error) {
          say(text.msgError, true);
        }
        return;
      }

      const lines = [];
      const seen = new Set();
      $$('[data-label]', form).forEach((field) => {
        if (field.type === 'radio' && !field.checked) return;
        if (seen.has(field.name)) return;
        const value = field.tagName === 'SELECT' ? field.options[field.selectedIndex].text : field.value.trim();
        if (!value) return;
        seen.add(field.name);
        lines.push(field.name === 'message' ? `\n${field.dataset.label}:\n${value}` : `${field.dataset.label}: ${value}`);
      });
      const subject = `${text.subject} ${form.elements.name.value.trim()}`;
      location.href = `mailto:${text.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      say(text.msgMail);
    });
  })();
})();
