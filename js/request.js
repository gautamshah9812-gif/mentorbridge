/*
 * request.js
 * Purpose: sets up the mentorship request form and My Requests.
 */
$(function () {
  const { storage, checks, mentors, findMentor } = MentorBridge;
  const $form = $('#request-form');
  const $mentor = $('#mentor');

  /* Adds every mentor and selects the one in the page link, if there is one. */
  function fillMentors() {
    mentors.forEach((mentor) => {
      $('<option>').val(mentor.id).text(`${mentor.name}, ${mentor.field}`).appendTo($mentor);
    });
    const chosenId = new URLSearchParams(window.location.search).get('mentor');
    if (findMentor(chosenId)) {
      $mentor.val(chosenId);
    }
  }

  /* Returns the text for one request card. */
  function getCardText(request) {
    const mentor = findMentor(request.mentor);
    return {
      title: mentor ? mentor.name : 'Mentor',
      summary: request.topic,
      answers: [
        ['Your name', request.name],
        ['Email', request.email],
        ['University', request.university],
        ['Course', request.course],
        ['Year of study', request.year],
        ['Contact method', request.contact],
        ['Message', request.message]
      ]
    };
  }

  const rules = {
    name: checks.name,
    email: checks.email,
    university: checks.required('Select your university.'),
    course: checks.required('Enter your course.'),
    year: checks.required('Select your year of study.'),
    mentor: checks.required('Select a mentor.'),
    topic: checks.required('Select a topic.'),
    contact: checks.required('Select a contact method.'),
    message: checks.longText,
    consent: checks.required('Confirm that you agree to save your details.')
  };

  const addRequest = MentorBridge.setUpStatusList({
    $list: $('#request-list'),
    storageKey: storage.KEYS.requests,
    getCardText,
    wording: {
      waitingStatus: 'Pending',
      completeStatus: 'Accepted',
      completeMessage: 'Sample response: your mentor accepted your request.',
      simulateLabel: 'Simulate mentor response',
      cancelLabel: 'Cancel request',
      cancelQuestion: 'Cancel this request?',
      confirmCancelLabel: 'Yes, cancel request',
      removeLabel: 'Remove request',
      removeQuestion: 'Remove this request?',
      confirmRemoveLabel: 'Yes, remove request',
      keepLabel: 'Keep request',
      removedMessage: 'Request removed.'
    }
  });

  fillMentors();
  MentorBridge.setUpForm($form, rules, addRequest);
});
