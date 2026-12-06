/*
 * status-cards.js
 * Purpose: saves submitted forms and shows them as status cards. Used for
 * My Requests and My Applications.
 * Everything the user typed is added with .text(), so it can never run as code.
 */
window.MentorBridge = window.MentorBridge || {};

/* Sets up one list. The options give its storage key, wording and card details.
   Returns a function that adds a new item. */
MentorBridge.setUpStatusList = function (options) {
  const { storage, icon } = MentorBridge;
  const { $list, storageKey, wording, getCardText } = options;
  const $heading = $('#status-title');
  const $empty = $('#status-empty');
  let items = loadItems();

  /* Loads saved items, ignoring anything that is not an object. */
  function loadItems() {
    return storage.readList(storageKey).filter((item) => item && typeof item === 'object');
  }

  function saveItems() {
    return storage.write(storageKey, items);
  }

  function announce(message) {
    $('#status-announcement').text(message);
  }

  function updateEmptyMessage() {
    $empty.prop('hidden', items.length > 0);
    $list.prop('hidden', items.length === 0);
  }

  function createButton(text, className, onClick) {
    return $('<button>').attr('type', 'button').addClass(`button ${className}`).text(text).on('click', onClick);
  }

  /* Returns the date as day, month and year, or nothing if it is not valid. */
  function formatDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* Lists all the answers inside an element that opens and closes. */
  function createDetails(answers) {
    const $answers = $('<dl>');
    answers.filter(([, value]) => value).forEach(([label, value]) => {
      $answers.append($('<dt>').text(label), $('<dd>').text(value));
    });
    return $('<details>').addClass('status-details').append($('<summary>').text('View details'), $answers);
  }

  /* Changes an item to its final status and updates its card. */
  function completeItem(item, $card) {
    item.status = wording.completeStatus;
    saveItems();
    const $newCard = createCard(item);
    $card.replaceWith($newCard);
    $newCard.find('.status-result').hide().slideDown(400);
    $newCard.find('.status-title').trigger('focus');
    announce(`${wording.completeStatus}. ${wording.completeMessage}`);
  }

  /* Removes an item, closes its card and moves the focus to the panel heading. */
  function removeItem(item, $card) {
    items = items.filter((savedItem) => savedItem !== item);
    saveItems();
    $heading.trigger('focus');
    announce(wording.removedMessage);
    $card.slideUp(300, () => {
      $card.remove();
      updateEmptyMessage();
    });
  }

  /* Returns the question shown before anything is removed. */
  function createConfirmation(item, $card, $actions, isComplete) {
    const $confirmation = $('<div>').attr({ role: 'group', 'aria-label': 'Confirm' }).hide();
    const closeConfirmation = () => {
      $confirmation.stop(true, true).slideUp(200);
      $actions.stop(true, true).slideDown(200);
      $actions.find('.remove-button').trigger('focus');
    };
    return $confirmation.append(
      $('<p>').addClass('confirm-title').text(isComplete ? wording.removeQuestion : wording.cancelQuestion),
      $('<p>').addClass('confirm-text').text('It will be removed from this browser.'),
      $('<div>').addClass('status-actions').append(
        createButton(wording.keepLabel, 'button-secondary keep-button', closeConfirmation),
        createButton(isComplete ? wording.confirmRemoveLabel : wording.confirmCancelLabel, 'button-primary', function () {
          $(this).prop('disabled', true);
          removeItem(item, $card);
        })
      )
    );
  }

  /* Builds one status card. */
  function createCard(item) {
    const isComplete = item.status === wording.completeStatus;
    const text = getCardText(item);
    const $card = $('<li>').addClass('status-card').toggleClass('is-complete', isComplete);
    const $actions = $('<div>').addClass('status-actions');
    const $confirmation = createConfirmation(item, $card, $actions, isComplete);

    if (!isComplete) {
      $actions.append(createButton(wording.simulateLabel, 'button-primary', () => completeItem(item, $card)));
    }
    $actions.append(createButton(
      isComplete ? wording.removeLabel : wording.cancelLabel,
      'button-secondary remove-button',
      () => {
        $actions.stop(true, true).slideUp(200);
        $confirmation.stop(true, true).slideDown(200);
        $confirmation.find('.keep-button').trigger('focus');
      }
    ));

    return $card.append(
      $('<p>').addClass('status-badge')
        .html(icon(isComplete ? 'check' : 'clock'))
        .append($('<span>').text(isComplete ? wording.completeStatus : wording.waitingStatus)),
      $('<h3>').addClass('status-title').attr('tabindex', '-1').text(text.title),
      $('<p>').addClass('status-summary').text(text.summary),
      $('<p>').addClass('status-date').text(formatDate(item.date)),
      isComplete ? $('<p>').addClass('status-result').text(wording.completeMessage) : '',
      createDetails(text.answers),
      $actions,
      $confirmation
    );
  }

  /* Shows every saved item, newest first. */
  function renderItems() {
    $list.empty().append(items.map(createCard));
    updateEmptyMessage();
  }

  /* Adds a new item at the top. Returns true if the browser stored it. */
  function addItem(answers) {
    const item = { ...answers, status: wording.waitingStatus, date: new Date().toISOString() };
    items.unshift(item);
    const isStored = saveItems();
    updateEmptyMessage();
    createCard(item).hide().prependTo($list).slideDown(500);
    return isStored;
  }

  renderItems();

  /* Keeps the list up to date if it changes in another tab. */
  $(window).on('storage', (event) => {
    if (event.originalEvent.key === storageKey) {
      items = loadItems();
      renderItems();
    }
  });

  return addItem;
};
