/* Envío de formularios a enviar.php (correo a Hernán).
   Si el servidor no responde (por ejemplo, abriendo la web sin hosting),
   se ofrece enviar lo mismo por WhatsApp. */
(function () {
  "use strict";

  function data(form) {
    const d = {};
    new FormData(form).forEach((v, k) => { d[k] = typeof v === "string" ? v.trim() : v; });
    return d;
  }

  function validate(form) {
    let first = null;
    form.querySelectorAll("[required]").forEach(el => {
      const bad = el.type === "checkbox" ? !el.checked : !String(el.value).trim() || (el.type === "email" && el.value && !/^\S+@\S+\.\S+$/.test(el.value));
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad && !first) first = el;
    });
    return first;
  }

  async function send(payload) {
    const res = await fetch("enviar.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const j = await res.json();
    if (!j.ok) throw new Error(j.error || "Error");
    return j;
  }

  window.bindForm = function (form, opts) {
    opts = opts || {};
    const status = form.querySelector(".form-status");
    const btn = form.querySelector('[type="submit"]');
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const bad = validate(form);
      if (bad) {
        status.className = "form-status err";
        status.textContent = "Revisa los campos obligatorios marcados con *.";
        bad.focus();
        return;
      }
      const d = data(form);
      if (d.web) return; // honeypot
      const payload = Object.assign({}, d, opts.extra ? opts.extra(d) : {});
      const label = btn.textContent;
      btn.disabled = true; btn.textContent = "Enviando…";
      try {
        const r = await send(payload);
        status.className = "form-status ok";
        status.textContent = opts.ok || "Enviado correctamente.";
        if (opts.onSuccess) opts.onSuccess(r, payload);
        form.reset();
      } catch (err) {
        status.className = "form-status err";
        const wa = opts.waText ? window.waLink(opts.waText(payload)) : window.waLink();
        status.innerHTML = 'No pudimos enviar el formulario en este momento. <a href="' + wa + '" target="_blank" rel="noopener" style="text-decoration:underline">Envíalo por WhatsApp</a> y te atendemos al instante.';
        if (opts.onFail) opts.onFail(payload);
      } finally {
        btn.disabled = false; btn.textContent = label;
      }
    });
  };
})();
