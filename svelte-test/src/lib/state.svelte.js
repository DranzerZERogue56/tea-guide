// SHARED STATE. A file ending in .svelte.js may use runes ($state) outside a component.
//
// OLD app.js kept ~15 loose `let` variables (currentView, currentModalTeaId, ...) and every change had to be
// followed by a hand-written re-render call (renderCatalog(), switchView() ...).
// NEW: one reactive object. Whenever a component READS ui.view and someone WRITES ui.view = 'quiz',
// Svelte updates exactly the parts of the page that used it. No render functions at all.

let saved = null;
try { saved = localStorage.getItem('tea-theme'); } catch {}

export const ui = $state({
  view: 'catalog',
  modal: null,        // null, or { kind: 'tea' | 'recipe' | 'gear', id }
  servings: 1,        // 1-4, used by the modal's serving picker
  quizRunning: false, // true while questions are on screen (phones hide the hero then)
  dark: (saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'
});

export const go = view => (ui.view = view);
export const open = (kind, id) => { ui.modal = { kind, id }; ui.servings = 1; };
export const close = () => (ui.modal = null);
