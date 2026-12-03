// Shared, mutable app state. Kept in one object so every script file can update it.
const state = {
  root: load() || {id: 'root', text: 'Location', done: false, children: [
    node('Rossland', false, [node('Loading Machine'), node('Forklift', true), node('Ladders')]),
    node('Abbycel', false, [node('Hopper'), node('Conveyer', true), node('Ladders')]),
    node('MC', false, [node('Loading Machine', true), node('Forklift', true)])
  ]},
  mode: null,        // 'edit' or 'check'; null while the start screen is showing
  currentId: 'root',
  filter: 'all',
  editing: null,
  lastDeleted: null,
  equipmentBoxTimer: null,
  installPrompt: null  // saved "Install app" prompt, when the browser offers one
};
