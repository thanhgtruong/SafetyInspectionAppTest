// Shared, mutable app state. Kept in one object so every script file can update it.
const state = {
  root: load() || {id: 'root', text: 'My list', done: false, children: [
    node('Groceries', false, [node('Oat milk'), node('Bread', true), node('Apples')]),
    node('Weekend trip', false, [node('Pack bags'), node('Book campsite', true), node('Fill up gas')]),
    node('Birthday gift for Sam', false, [node('Pick a gift', true), node('Wrap it', true)])
  ]},
  mode: null,        // 'edit' or 'check'; null while the start screen is showing
  currentId: 'root',
  filter: 'all',
  editing: null,
  lastDeleted: null,
  toastTimer: null,
  installPrompt: null  // saved "Install app" prompt, when the browser offers one
};
