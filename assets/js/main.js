/* ALFRE4EXPORT · JS mínimo (menú móvil y formulario por mailto). No carga nada externo ni guarda datos. */
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  var form = document.getElementById('form-contacto');
  if (form) {
    // La validación la hacemos nosotros (errores en línea, en el idioma de la página); sin JS sigue valiendo la nativa.
    form.noValidate = true;
    var T = {};
    try { T = JSON.parse(form.getAttribute('data-i18n') || '{}'); } catch (err) { T = {}; }
    var t = function (k, d) { return T[k] || d; };
    var v = function (n) { return (form.elements[n] && form.elements[n].value || '').trim(); };
    var errBox = function (el) { return document.getElementById('err-' + el.id); };
    var setErr = function (el, msg) {
      var box = errBox(el);
      if (!box) { return; }
      if (msg) { box.textContent = msg; box.hidden = false; el.setAttribute('aria-invalid', 'true'); }
      else { box.textContent = ''; box.hidden = true; el.removeAttribute('aria-invalid'); }
    };
    var check = function (el) {
      var msg = '';
      if (el.type === 'checkbox') {
        if (el.required && !el.checked) { msg = t('errConsent', 'Tienes que aceptar la política de privacidad.'); }
      } else {
        var val = (el.value || '').trim();
        if (el.required && !val) { msg = t('errRequired', 'Este campo es obligatorio.'); }
        else if (val && el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(val)) { msg = t('errEmail', 'Escribe un correo válido, por ejemplo nombre@empresa.com.'); }
        else if (val && el.type === 'tel' && !/^[+(]?[\d][\d\s().-]{5,}$/.test(val)) { msg = t('errTel', 'Escribe un teléfono válido, con prefijo (por ejemplo +34 600 000 000).'); }
      }
      setErr(el, msg);
      return !msg;
    };
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
    fields.forEach(function (el) {
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', function () { if (el.required || (el.value || '').trim()) { check(el); } else { setErr(el, ''); } });
      el.addEventListener('input', function () { var box = errBox(el); if (box && !box.hidden) { check(el); } });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      fields.forEach(function (el) { if (!check(el) && !first) { first = el; } });
      if (first) { first.focus(); return; }
      var asunto = t('asunto', 'Consulta desde la web: ') + (v('empresa') || v('nombre'));
      var cuerpo = [
        t('nombre', 'Nombre: ') + v('nombre'),
        t('empresa', 'Empresa: ') + v('empresa'),
        t('telefono', 'Teléfono: ') + v('telefono'),
        t('email', 'Email: ') + v('email'),
        t('interes', 'Me interesa: ') + v('interes'),
        '',
        v('mensaje'),
        '',
        t('consent', '(He leído la política de privacidad y acepto que ALFRE4EXPORT S.L. trate estos datos para atender mi consulta.)')
      ].join('\n');
      window.location.href = 'mailto:info@alfre4export.com?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
    });
  }
})();
