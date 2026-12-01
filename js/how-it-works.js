/*
 * how-it-works.js
 * Purpose: builds the bridge one step at a time and controls the statistics,
 * questions and student stories.
 */

/* ---------- Bridge steps ---------- */
$(function () {
  const { artwork } = MentorBridge;
  const $bridge = $('#bridge');
  const $spans = $('.bridge-span');
  const $traveller = $('.traveller');
  const $stages = $('.stage');
  const $next = $('#next-step');
  const $previous = $('#previous-step');
  const $restart = $('#restart-journey');
  const $finish = $('#journey-finish');
  const totalSteps = $stages.length;
  let currentStep = 1;

  /* Builds the bridge up to this step and walks the traveller across. */
  function updateBridge(step) {
    $bridge.attr('data-step', step);
    $spans.each(function (index) {
      $(this).toggleClass('is-built', index < step);
    });
  }

  /* Shows finished stages, and slides in the content of a new one. */
  function updateStages(step) {
    $stages.each(function (index) {
      const $stage = $(this);
      const $content = $stage.find('.stage-content');
      const wasLocked = $stage.hasClass('is-locked');
      const isLocked = index >= step;

      $stage.toggleClass('is-locked', isLocked).toggleClass('is-current', index === step - 1);
      $stage.find('.stage-placeholder').prop('hidden', !isLocked);
      $content.stop(true, true);
      if (isLocked) {
        $content.hide();
      } else if (wasLocked) {
        $content.hide().delay(250).slideDown(500);
      } else {
        $content.show();
      }
      if (index === step - 1) {
        $stage.attr('aria-current', 'step');
      } else {
        $stage.removeAttr('aria-current');
      }
    });
  }

  /* Updates the progress bar and tells screen readers what has appeared. */
  function updateProgress(step) {
    const $stage = $stages.eq(step - 1);
    const details = `: ${$stage.data('title')}. ${$stage.find('.stage-content p').text()}`;
    $('#journey-status')
      .text(`Step ${step} of ${totalSteps}`)
      .append($('<span>').addClass('visually-hidden').text(details));
    $('#journey-progress')
      .attr({ 'aria-valuenow': step, 'aria-valuetext': `Step ${step} of ${totalSteps}` })
      .find('.progress-fill').stop(true).animate({ width: `${(step / totalSteps) * 100}%` }, 900);
  }

  /* Shows only the buttons that are useful on this step. */
  function updateControls(step) {
    const isLast = step === totalSteps;
    $next.prop('hidden', isLast);
    $finish.prop('hidden', !isLast);
    $previous.add($restart).prop('hidden', step === 1);
    if (!isLast) {
      $('#next-label').text(`Next: ${$stages.eq(step).data('title')}`);
    }
  }

  /* Moves to a step and updates every part of the journey. */
  function goToStep(step) {
    currentStep = step;
    updateBridge(step);
    updateStages(step);
    updateProgress(step);
    updateControls(step);
  }

  /* Moves the focus if the button that was used is now hidden. */
  function keepFocusVisible($button) {
    if ($button.prop('hidden')) {
      (currentStep === totalSteps ? $finish : $next).trigger('focus');
    }
  }

  $spans.html(artwork.spanEmpty + artwork.spanBuilt);
  $traveller.html(artwork.traveller);
  $('#journey-controls').prop('hidden', false);
  $stages.slice(1).addClass('is-locked');
  goToStep(1);

  $next.on('click', () => {
    goToStep(currentStep + 1);
    keepFocusVisible($next);
  });
  $previous.on('click', () => {
    goToStep(currentStep - 1);
    keepFocusVisible($previous);
  });
  $restart.on('click', () => {
    goToStep(1);
    keepFocusVisible($restart);
  });

  /* The traveller only bobs up and down while walking. */
  $('#next-step, #previous-step, #restart-journey').on('click', () => $traveller.addClass('is-walking'));
  $traveller.on('animationend', () => $traveller.removeClass('is-walking'));
});

/* ---------- Statistics ---------- */
$(function () {
  const { mentors } = MentorBridge;
  const totals = {
    mentors: mentors.length,
    fields: new Set(mentors.map((mentor) => mentor.field)).size,
    languages: new Set(mentors.flatMap((mentor) => mentor.languages)).size
  };

  /* Counts each number up from zero. */
  function countUp() {
    $('.statistic-number').each(function () {
      const $number = $(this);
      const total = totals[$number.data('statistic')];
      $({ value: 0 }).animate({ value: total }, {
        duration: 1200,
        step: (value) => $number.text(Math.round(value)),
        complete: () => $number.text(total)
      });
    });
  }

  /* Starts counting the first time the numbers can be seen. */
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      countUp();
    }
  }, { threshold: 0.4 });

  observer.observe($('#statistics').get(0));
});

/* ---------- Questions ---------- */
$(function () {
  const $questions = $('.faq-question');

  /* Opens or closes one answer. */
  function setAnswer($question, isOpen) {
    const $answer = $('#' + $question.attr('aria-controls'));
    $question.attr('aria-expanded', String(isOpen));
    $answer.stop(true, true)[isOpen ? 'slideDown' : 'slideUp'](300);
  }

  /* All answers can be read without JavaScript, so they are closed here. */
  $questions.attr('aria-expanded', 'false');
  $('.faq-answer').hide();

  $questions.on('click', function () {
    const $question = $(this);
    const willOpen = $question.attr('aria-expanded') === 'false';
    $questions.not($question).filter('[aria-expanded="true"]').each(function () {
      setAnswer($(this), false);
    });
    setAnswer($question, willOpen);
  });
});

/* ---------- Student stories ---------- */
$(function () {
  const $slides = $('.story-slide');
  const $dots = $('.story-dot');
  let currentStory = 0;

  /* Shows one story. Going past either end moves round to the other end. */
  function showStory(index) {
    currentStory = (index + $slides.length) % $slides.length;
    $slides.each(function (slideIndex) {
      $(this)
        .toggleClass('is-active', slideIndex === currentStory)
        .toggleClass('is-before', slideIndex < currentStory);
    });
    $dots.removeAttr('aria-current').eq(currentStory).attr('aria-current', 'true');
  }

  /* Reads the new story to screen readers after it changes. */
  function changeStory(index) {
    showStory(index);
    const $slide = $slides.eq(currentStory);
    $('#story-status').text([
      $slide.find('.story-label').text() + '.',
      $slide.find('.story-quote').text(),
      $slide.find('.story-author').text()
    ].join(' '));
  }

  $('#story-controls').prop('hidden', false);
  showStory(0);

  $('#previous-story').on('click', () => changeStory(currentStory - 1));
  $('#next-story').on('click', () => changeStory(currentStory + 1));
  $dots.on('click', function () {
    changeStory($dots.index(this));
  });
});
