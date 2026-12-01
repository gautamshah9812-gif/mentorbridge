/*
 * storage.js
 * Purpose: one safe place to read and write browser storage. If storage is
 * blocked or full, the site still works but the data is not kept.
 */
window.MentorBridge = window.MentorBridge || {};

MentorBridge.storage = (function () {
  const KEYS = {
    requests: 'mb_requests',
    applications: 'mb_applications',
    savedMentors: 'mb_saved_mentors',
    theme: 'mb_theme',
    recent: 'mb_recent'
  };

  /* Recently viewed mentors only last for this visit, so they use sessionStorage. */
  function getStore(key) {
    return key === KEYS.recent ? window.sessionStorage : window.localStorage;
  }

  /* Returns the saved value, or the fallback if nothing valid is stored. */
  function read(key, fallback) {
    try {
      const value = getStore(key).getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return fallback;
    }
  }

  /* Reads a list. Anything that is not a list is ignored. */
  function readList(key) {
    const value = read(key, []);
    return Array.isArray(value) ? value : [];
  }

  /* Saves a value. Returns false if the browser could not save it. */
  function write(key, value) {
    try {
      getStore(key).setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  return { KEYS, read, readList, write };
}());
