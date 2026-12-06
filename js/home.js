/*
 * home.js
 * Purpose: shows the featured mentors on the Home page.
 */
$(function () {
  const featuredIds = ['amara', 'omar', 'sofia', 'kwame'];
  const featuredMentors = featuredIds.map(MentorBridge.findMentor);

  MentorBridge.cards.render($('#featured-mentors'), featuredMentors);
});
