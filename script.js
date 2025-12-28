// This file is intentionally left (mostly) empty.
// The entire game functionality is driven by HTML and CSS.

console.log("Welcome to the Dungeon. No JS logic is running here.");

// Debug helper to investigate validation issues
const actionInput = document.getElementById('action-choice');
if (actionInput) {
  actionInput.addEventListener('input', (e) => {
    console.group('Input Debug');
    console.log('Current Value:', `"${e.target.value}"`);
    console.log('Pattern:', e.target.getAttribute('pattern'));
    console.log('Is Valid?', e.target.checkValidity());
    console.log('Validity State:', e.target.validity);
    console.groupEnd();
  });
}