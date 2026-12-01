/*
 * validation.js
 * Purpose: checks form answers and shows accessible error messages.
 * Used by the request and application forms.
 */
window.MentorBridge = window.MentorBridge || {};

/* ---------- Checks ----------
   Each check returns an error message, or an empty string if the answer is valid. */
MentorBridge.checks = {
  MIN_LENGTH: 30,
  MAX_LENGTH: 500,

  required: (message) => (value) => (value ? '' : message),

  name(value) {
    if (!value) {
      return 'Enter your full name.';
    }
    return /^[\p{L}\p{M}][\p{L}\p{M}' .’-]*$/u.test(value)
      ? '' : 'Use only letters, spaces, hyphens, full stops and apostrophes in your name.';
  },

  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ? '' : 'Enter an email like name@example.com.'),

  years(value) {
    if (!value) {
      return 'Enter your years of experience.';
    }
    return /^\d{1,2}$/.test(value) && Number(value) <= 60
      ? '' : 'Enter a whole number from 0 to 60.';
  },

  /* LinkedIn is optional, so an empty answer is fine. */
  linkedIn(value) {
    const message = 'Enter a LinkedIn link that starts with https://';
    if (!value) {
      return '';
    }
    try {
      const url = new URL(value);
      const isLinkedIn = /^([a-z0-9-]+\.)*linkedin\.com$/.test(url.hostname);
      return url.protocol === 'https:' && isLinkedIn ? '' : message;
    } catch (error) {
      return message;
    }
  },

  longText(value) {
    const { MIN_LENGTH, MAX_LENGTH } = MentorBridge.checks;
    if (value.length < MIN_LENGTH) {
      return `Write at least ${MIN_LENGTH} characters.`;
    }
    return value.length > MAX_LENGTH ? `Write no more than ${MAX_LENGTH} characters.` : '';
  }
};

/* ---------- Form set-up ----------
   rules: one check for each field name.
   saveAnswers: called with valid answers. Returns true if they were stored. */
MentorBridge.setUpForm = function ($form, rules, saveAnswers) {
  const { checks, icon } = MentorBridge;
  const fieldNames = Object.keys(rules);
  const checkedFields = new Set();
  const $summary = $('#error-summary');
  const $success = $('#success-message');
  const $announcement = $('#form-announcement');
  const $longText = $form.find('textarea');
  const $counter = $form.find('.character-count');
  let counterTimer;

  function getControl(name) {
    return $form.find(`[name="${name}"]`);
  }

  /* Returns a trimmed answer, or true or false for a checkbox. */
  function getValue(name) {
    const $control = getControl(name);
    return $control.is(':checkbox') ? $control.prop('checked') : $control.val().trim();
  }

  /* Shows or clears the error for one field. Returns the error message. */
  function checkField(name) {
    const $control = getControl(name);
    const message = rules[name](getValue(name));
    const isValid = !message && Boolean(getValue(name));

    checkedFields.add(name);
    $control.attr('aria-invalid', String(Boolean(message)));
    $control.closest('.form-field')
      .toggleClass('has-error', Boolean(message))
      .toggleClass('is-valid', isValid);
    $(`#${name}-error`)
      .prop('hidden', !message)
      .html(message ? icon('alert') : '')
      .append(message ? $('<span>').text(`Error: ${message}`) : '');
    return message;
  }

  /* Lists every problem with a link to its field, then moves the focus there. */
  function showSummary(errors) {
    const problems = errors.length === 1 ? 'problem' : 'problems';
    $('#error-summary-title').text(`Fix ${errors.length} ${problems} to continue`);
    $('#error-summary-list').empty().append(errors.map((error) => $('<li>').append(
      $('<a>').addClass('error-link').attr('href', `#${error.name}`).text(error.message)
    )));
    $summary.prop('hidden', false).hide().slideDown(250).trigger('focus');
  }

  /* Shows how many characters are left. */
  function updateCounter() {
    const remaining = checks.MAX_LENGTH - $longText.val().trim().length;
    const text = remaining < 0 ? `${-remaining} over the limit.` : `${remaining} left.`;
    $counter.text(text).toggleClass('is-over-limit', remaining < 0);
    return text;
  }

  /* Clears the form and all of its messages. */
  function resetForm() {
    $form.get(0).reset();
    checkedFields.clear();
    clearTimeout(counterTimer);
    $announcement.empty();
    $form.find('[aria-invalid]').removeAttr('aria-invalid');
    $form.find('.form-field').removeClass('has-error is-valid');
    $form.find('.field-error').prop('hidden', true).empty();
    updateCounter();
  }

  /* Confirms the save and says if the browser could not keep the details. */
  function showSuccess(isStored) {
    const storageNote = isStored
      ? '' : ' Your browser could not save them, so they will be lost when you leave this page.';
    $('#success-text').text(`This is a demo, so your details have not been sent to anyone.${storageNote}`);
    $success.prop('hidden', false).hide().slideDown(300).trigger('focus');
  }

  /* Checks every field, then shows the errors or saves the answers. */
  function handleSubmit(event) {
    event.preventDefault();
    $success.prop('hidden', true);
    const errors = fieldNames
      .map((name) => ({ name, message: checkField(name) }))
      .filter((error) => error.message);

    if (errors.length > 0) {
      showSummary(errors);
      return;
    }

    const answers = {};
    fieldNames.forEach((name) => {
      answers[name] = getValue(name);
    });
    $summary.prop('hidden', true);
    const isStored = saveAnswers(answers);
    resetForm();
    showSuccess(isStored);
  }

  $form.attr('novalidate', '').on('submit', handleSubmit);
  $('#submit-button').prop('disabled', false);
  updateCounter();

  /* When someone leaves a field, check it only if it has an answer. */
  $form.on('focusout', '[name]', function () {
    if (getValue(this.name)) {
      const message = checkField(this.name);
      if (message) {
        $announcement.text(`Error: ${message}`);
      }
    }
  });

  /* Once a field has been checked, update its message as it changes. */
  $form.on('input change', '[name]', function () {
    if (checkedFields.has(this.name)) {
      checkField(this.name);
    }
  });

  /* Wait for a pause in typing before screen readers hear the count. */
  $longText.on('input', function () {
    const text = updateCounter();
    clearTimeout(counterTimer);
    counterTimer = setTimeout(() => $announcement.text(`Characters: ${text}`), 1000);
  });

  /* Error links go straight to the field and keep its label in view. */
  $summary.on('click', '.error-link', function (event) {
    event.preventDefault();
    const control = $($(this).attr('href')).get(0);
    control.focus({ preventScroll: true });
    control.closest('.form-field').scrollIntoView({ block: 'center' });
  });

  $success.on('click', 'a', function (event) {
    event.preventDefault();
    $($(this).attr('href')).trigger('focus');
  });
};
