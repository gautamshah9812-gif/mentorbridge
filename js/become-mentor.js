/*
 * become-mentor.js
 * Purpose: sets up the mentor application form and My Applications.
 */
$(function () {
  const { storage, checks } = MentorBridge;

  /* Returns the text for one application card. */
  function getCardText(application) {
    return {
      title: application.name,
      summary: `${application.role}, ${application.field}`,
      answers: [
        ['Email', application.email],
        ['Years of experience', application.experience],
        ['Languages', application.languages],
        ['LinkedIn', application.linkedin],
        ['Availability', application.availability],
        ['Short bio', application.bio]
      ]
    };
  }

  const rules = {
    name: checks.name,
    email: checks.email,
    role: checks.required('Enter your current role.'),
    field: checks.required('Select a field.'),
    experience: checks.years,
    languages: checks.required('Enter at least one language.'),
    linkedin: checks.linkedIn,
    availability: checks.required('Select your availability.'),
    bio: checks.longText,
    consent: checks.required('Confirm that you agree to save your details.')
  };

  const addApplication = MentorBridge.setUpStatusList({
    $list: $('#application-list'),
    storageKey: storage.KEYS.applications,
    getCardText,
    wording: {
      waitingStatus: 'Under review',
      completeStatus: 'Approved',
      completeMessage: 'Sample decision: your application was approved.',
      simulateLabel: 'Simulate review',
      cancelLabel: 'Withdraw application',
      cancelQuestion: 'Withdraw this application?',
      confirmCancelLabel: 'Yes, withdraw application',
      removeLabel: 'Remove application',
      removeQuestion: 'Remove this application?',
      confirmRemoveLabel: 'Yes, remove application',
      keepLabel: 'Keep application',
      removedMessage: 'Application removed.'
    }
  });

  MentorBridge.setUpForm($('#application-form'), rules, addApplication);
});
