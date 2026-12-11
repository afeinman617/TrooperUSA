/* Quote form (Get a Quote page). Validates the required fields, then posts the form to
   Netlify Forms (form name "quote"; the hidden form-name field + data-netlify attribute in the
   markup let Netlify detect it at deploy time). Submissions appear in the Netlify dashboard
   under Forms, with email notifications configured there. Locally (npx serve) the POST has
   nowhere to go, so the error message is shown instead of the confirmation. */
(function () {
  var form = document.getElementById('quote-form');
  if (!form) return;
  var error = document.getElementById('quote-error');
  var success = document.getElementById('quote-success');
  var button = form.querySelector('button[type="submit"]');
  var REQUIRED = ['name', 'company', 'email'];
  var INVALID_MSG = 'Please fill in your name, company and a valid email.';
  var SEND_MSG = 'Sorry, your request could not be sent. Please call us at (480) 246-8016.';

  function showError(msg) {
    error.textContent = msg;
    error.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = REQUIRED.map(function (n) { return form.elements[n]; })
      .filter(function (f) { return f.value.trim() === '' || !f.checkValidity(); });
    if (bad.length) {
      showError(INVALID_MSG);
      bad[0].focus();
      return;
    }
    error.hidden = true;
    button.disabled = true;

    var body = new URLSearchParams(new FormData(form)).toString();
    fetch(form.getAttribute('action') || '/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body,
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      button.hidden = true;
      success.hidden = false;
      success.setAttribute('tabindex', '-1');
      success.focus();
    }).catch(function () {
      button.disabled = false;
      showError(SEND_MSG);
    });
  });
})();
