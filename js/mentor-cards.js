/*
 * mentor-cards.js
 * Purpose: builds mentor flip cards and controls flipping, saving and the
 * profile pop-up. Used by the Home and Find a Mentor pages.
 */
window.MentorBridge = window.MentorBridge || {};

MentorBridge.cards = (function () {
  const { storage, icon, findMentor } = MentorBridge;
  const MAX_RECENT = 3;

  /* Ids are also kept here, so the page still works if storage is blocked. */
  const savedIds = loadIds(storage.KEYS.savedMentors);
  const recentIds = loadIds(storage.KEYS.recent).slice(0, MAX_RECENT);

  /* Loads mentor ids, ignoring repeats and any that no longer exist. */
  function loadIds(key) {
    return [...new Set(storage.readList(key))].filter(findMentor);
  }

  /* Returns one list item with an icon. */
  function detailItem(iconName, text) {
    return `<li class="detail-item">${icon(iconName)}<span>${text}</span></li>`;
  }

  /* Returns the HTML for one card. All text comes from data/mentors.js. */
  function createCard(mentor) {
    const isSaved = savedIds.includes(mentor.id);
    return `
      <li class="mentor-card" data-mentor-id="${mentor.id}">
        <article class="mentor-card-inner">
          <div class="mentor-card-front">
            <div class="mentor-photo-area">
              <img class="mentor-photo" src="${mentor.photo}" alt="" width="240" height="240">
            </div>
            <div class="mentor-card-text">
              <h3>${mentor.name}</h3>
              <p class="mentor-role">${mentor.role}</p>
              <ul class="detail-list">
                ${detailItem('briefcase', mentor.field)}
                ${detailItem('pin', mentor.city)}
              </ul>
              <button class="flip-button" type="button">Show skills<span class="visually-hidden"> for ${mentor.name}</span>${icon('arrow-right')}</button>
            </div>
            <button class="icon-button save-button" type="button" aria-pressed="${isSaved}" aria-label="Save ${mentor.name}">${icon('heart')}</button>
          </div>
          <div class="mentor-card-back" inert>
            <div class="mentor-back-heading">
              <h3>${mentor.name}</h3>
              <button class="icon-button flip-back-button" type="button" aria-label="Show the front of ${mentor.name}’s card">${icon('restart')}</button>
            </div>
            <p class="mentor-skills-title">Can help with</p>
            <ul class="detail-list">${mentor.skills.map((skill) => detailItem('check', skill)).join('')}</ul>
            <ul class="detail-list">
              ${detailItem('clock', mentor.experience + ' years of experience')}
              ${detailItem('globe', mentor.languages.join(', '))}
            </ul>
            <div class="mentor-actions">
              <a class="button button-primary" href="request.html?mentor=${mentor.id}">Request mentorship</a>
              <button class="button button-secondary profile-button" type="button">View profile</button>
            </div>
          </div>
        </article>
      </li>`;
  }

  /* Flips a card, hides the other side from keyboards and moves the focus. */
  function flipCard($card, showBack) {
    $card.toggleClass('is-flipped', showBack);
    $card.find('.mentor-card-front').prop('inert', showBack);
    $card.find('.mentor-card-back').prop('inert', !showBack);
    const $target = $card.find(showBack ? '.flip-back-button' : '.flip-button');
    $target.get(0).focus({ preventScroll: true });
  }

  /* Saves a mentor, or removes one that is already saved. */
  function toggleSaved(id) {
    const position = savedIds.indexOf(id);
    const isSaved = position === -1;
    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(position, 1);
    }
    storage.write(storage.KEYS.savedMentors, savedIds);
    $(`.mentor-card[data-mentor-id="${id}"] .save-button`).attr('aria-pressed', String(isSaved));
    $(document).trigger('mentorbridge:saved');
  }

  /* Puts a mentor first in the recently viewed list and keeps the latest three. */
  function addRecent(id) {
    const others = recentIds.filter((recentId) => recentId !== id);
    recentIds.splice(0, recentIds.length, id, ...others.slice(0, MAX_RECENT - 1));
    storage.write(storage.KEYS.recent, recentIds);
  }

  /* Fills the pop-up with one mentor's details and opens it. */
  function openProfile(id) {
    const mentor = findMentor(id);
    const dialog = $('#profile-dialog').get(0);
    if (!mentor || !dialog || dialog.open) {
      return;
    }
    $('#profile-photo').attr('src', mentor.photo);
    $('#profile-name').text(mentor.name);
    $('#profile-role').text(`${mentor.role}, ${mentor.field}`);
    $('#profile-bio').text(mentor.bio);
    $('#profile-skills').html(mentor.skills.map((skill) => detailItem('check', skill)).join(''));
    $('#profile-about-title').text(`About ${mentor.name.split(' ')[0]}`);
    $('#profile-about').html([
      detailItem('graduation', mentor.university),
      detailItem('pin', mentor.city),
      detailItem('globe', mentor.languages.join(', ')),
      detailItem('clock', `${mentor.experience} years of experience`)
    ].join(''));
    $('#profile-request').attr('href', `request.html?mentor=${mentor.id}`);
    addRecent(id);
    dialog.showModal();
    dialog.scrollTop = 0;
    $('#profile-name').get(0).focus({ preventScroll: true });
  }

  /* Adds a set of cards to a list. */
  function render($list, mentors) {
    $list.html(mentors.map(createCard).join(''));
  }

  /* Connects all card and pop-up actions. */
  function bindEvents() {
    $(document)
      .on('click', '.mentor-card-front', function (event) {
        if (!$(event.target).closest('.save-button').length) {
          flipCard($(this).closest('.mentor-card'), true);
        }
      })
      .on('click', '.flip-back-button', function () {
        flipCard($(this).closest('.mentor-card'), false);
      })
      .on('click', '.save-button', function () {
        toggleSaved($(this).closest('.mentor-card').data('mentor-id'));
      })
      .on('click', '.profile-button', function () {
        openProfile($(this).closest('[data-mentor-id]').data('mentor-id'));
      });

    /* The dialog element is the target only when the area outside it is clicked. */
    $('#profile-dialog')
      .on('click', function (event) {
        const box = this.getBoundingClientRect();
        const isOutside = event.clientX < box.left || event.clientX > box.right
          || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === this && isOutside) {
          this.close();
        }
      })
      .on('close', function () {
        $(document).trigger('mentorbridge:viewed');
      })
      .find('.profile-close').on('click', function () {
        $('#profile-dialog').get(0).close();
      });
  }

  $(bindEvents);

  return {
    render,
    getSaved: () => savedIds.map(findMentor),
    getRecent: () => recentIds.map(findMentor)
  };
}());
