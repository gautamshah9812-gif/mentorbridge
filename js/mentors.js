/*
 * mentors.js
 * Purpose: search, filters, saved mentors and recently viewed mentors on
 * the Find a Mentor page.
 */
$(function () {
  const { mentors, cards } = MentorBridge;
  const $search = $('#mentor-search');
  const $university = $('#university-filter');
  const $language = $('#language-filter');
  const $chips = $('.filter-chip');
  const $results = $('#results');
  let selectedField = '';

  /* Adds each different value to a select, in alphabetical order. */
  function fillSelect($select, values) {
    [...new Set(values)].sort().forEach((value) => {
      $('<option>').val(value).text(value).appendTo($select);
    });
  }

  /* Checks one mentor against every filter. */
  function matchesFilters(mentor) {
    const searchWords = $search.val().trim().toLowerCase().split(/\s+/);
    const searchText = [mentor.name, mentor.role, mentor.field, ...mentor.skills].join(' ').toLowerCase();
    return searchWords.every((word) => searchText.includes(word))
      && (!selectedField || mentor.field === selectedField)
      && (!$university.val() || mentor.university === $university.val())
      && (!$language.val() || mentor.languages.includes($language.val()));
  }

  /* Shows the matching cards, or a message if there are none. */
  function showMatches(matches) {
    $('.mentor-card').each(function () {
      const id = $(this).data('mentor-id');
      $(this).prop('hidden', !matches.some((mentor) => mentor.id === id));
    });
    $('#no-results').prop('hidden', matches.length > 0);
  }

  /* Updates the count at once, then fades to the new results. Stopping the
     last fade first keeps this smooth when someone types quickly. */
  function updateResults() {
    const matches = mentors.filter(matchesFilters);
    const hasFilters = Boolean($search.val().trim() || selectedField || $university.val() || $language.val());
    $('#result-count').text(`${matches.length} ${matches.length === 1 ? 'mentor' : 'mentors'}`);
    $('#clear-filters').prop('hidden', !hasFilters);
    $results.stop(true).fadeTo(120, 0, () => showMatches(matches)).fadeTo(220, 1);
  }

  /* Selects one career field and updates the filter buttons. */
  function selectField(field) {
    selectedField = field;
    $chips.each(function () {
      $(this).attr('aria-pressed', String($(this).data('field') === field));
    });
  }

  /* Clears every filter and returns to the search box. */
  function clearFilters() {
    $search.val('');
    $university.val('');
    $language.val('');
    selectField('');
    $search.trigger('focus');
    updateResults();
  }

  /* Shows a row of mentors. Keeps the focus if a button in the row had it. */
  function renderPeople($list, $emptyMessage, people) {
    const focusedId = $list.find(':focus').closest('li').data('mentor-id');
    $list.html(people.map((mentor) => `
      <li data-mentor-id="${mentor.id}">
        <button class="person-button profile-button" type="button">
          <img class="person-photo" src="${mentor.photo}" alt="" width="48" height="48">${mentor.name}<span class="visually-hidden">, view profile</span>
        </button>
      </li>`).join(''));
    $list.prop('hidden', people.length === 0);
    $emptyMessage.prop('hidden', people.length > 0);
    if (focusedId) {
      $list.find(`[data-mentor-id="${focusedId}"] button`).trigger('focus');
    }
  }

  function renderSaved() {
    renderPeople($('#saved-mentors'), $('#saved-empty'), cards.getSaved());
  }

  function renderRecent() {
    renderPeople($('#recent-mentors'), $('#recent-empty'), cards.getRecent());
  }

  fillSelect($university, mentors.map((mentor) => mentor.university));
  fillSelect($language, mentors.flatMap((mentor) => mentor.languages));
  cards.render($('#mentor-grid'), mentors);
  renderSaved();
  renderRecent();
  $('#result-count').text(`${mentors.length} mentors`);

  $('#mentor-filters').on('submit', (event) => event.preventDefault());
  $search.on('input', updateResults);
  $university.add($language).on('change', updateResults);
  $chips.on('click', function () {
    selectField($(this).data('field'));
    updateResults();
  });
  $('.clear-filters').on('click', clearFilters);
  $(document).on('mentorbridge:saved', renderSaved);
  $(document).on('mentorbridge:viewed', renderRecent);
});
