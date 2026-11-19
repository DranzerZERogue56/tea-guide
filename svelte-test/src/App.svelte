<!-- THE APP SHELL: top bar, tab bar, hero banner, the six pages, pop-up, footer.
     OLD: index.html lines 25-72 and 222-270 (nav, SIX near-identical <header class="hero"> blocks, footer, theme script),
     app.js switchView() (24 lines that toggled 'hidden' on 12 elements) and the theme-toggle script.

     SVELTE LESSONS
     - ONE array (VIEWS) describes every tab: its icon, label, hero text and page component. The nav buttons,
       the hero banner and the page switching are all drawn from it with loops. Add a 7th tab = add one line.
     - Components are used like HTML tags: <Catalog />. A variable that holds a component is used as <Page />.
     - `hidden={...}` hides a page but keeps it alive, so each page remembers its search/filters when you leave
       and come back (the old site did the same by hiding divs). Quiz and Remedy use {#if} instead, so they
       start fresh every time you open them, like the old resetQuiz()/resetWellness().
     - $effect: whenever ui.dark changes, write the theme to <html data-theme> and localStorage. That is the
       whole old theme-toggle script.
     - UNITS: the page frame is in % (92% wide), text and gaps in rem+clamp() tokens (app.css). -->
<script>
  import Catalog from './components/Catalog.svelte';
  import Mixology from './components/Mixology.svelte';
  import Quiz from './components/Quiz.svelte';
  import Wellness from './components/Wellness.svelte';
  import Store from './components/Store.svelte';
  import Gear from './components/Gear.svelte';
  import Modal from './components/Modal.svelte';
  import { TEAS, RECIPES } from './lib/data.js';
  import { ui, go } from './lib/state.svelte.js';

  // tint = [light, dark] colour at the end of that tab's hero gradient
  const VIEWS = [
    { id: 'catalog',  ico: '🍵', label: 'Tea Catalog', page: Catalog,  title: 'Discover Your Perfect Tea', tint: ['#e8f4ec', '#14201a'],
      text: `Browse ${TEAS.length} teas across all caffeine levels and find your ideal cup.` },
    { id: 'mixology', ico: '🧪', label: 'Mixology',    page: Mixology, title: 'Tea Mixology', tint: ['#e8eef8', '#141a26'],
      text: `${RECIPES.length} creative recipes — milk-based lattes, iced coolers, tonics, and more.` },
    { id: 'quiz',     ico: '🔍', label: 'Find My Tea', page: Quiz,     title: 'Find My Perfect Tea', tint: ['#f5ede0', '#221a12'],
      text: 'Choose the <strong>Basic Quiz</strong> for a quick 6-question match, or the <strong>In-Depth Quiz</strong> for a 12-question personalised recommendation.' },
    { id: 'wellness', ico: '🌿', label: 'Tea Remedy',  page: Wellness, title: 'Tea Remedy Guide', tint: ['#eef5f0', '#1c1a26'],
      text: "Find teas that soothe common ailments and support your body's natural healing." },
    { id: 'store',    ico: '🛒', label: 'Store',       page: Store,    title: 'Tea Store', tint: ['#f0eef8', '#161f1b'],
      text: `Shop ${TEAS.length} teas from trusted retailers — with real prices, product images, and direct links.` },
    { id: 'gear',     ico: '⚙️', label: 'Brew Gear',   page: Gear,     title: 'Brew Gear', tint: ['#e9f3f0', '#14211e'],
      text: 'Fun tools for brewing a better cup.' }
  ];
  const view = $derived(VIEWS.find(v => v.id === ui.view));

  $effect(() => {
    if (ui.dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('tea-theme', ui.dark ? 'dark' : 'light'); } catch {}
  });
</script>

<div class="app" class:quiz-running={ui.view === 'quiz' && ui.quizRunning}>
  <nav class="navbar">
    <div class="brand"><span class="leaf">🌿</span> Tea Guide</div>
    <div class="tabs">
      {#each VIEWS as v (v.id)}
        <button class="tab" class:on={ui.view === v.id} onclick={() => go(v.id)}>
          <span class="ico" aria-hidden="true">{v.ico}</span><span>{v.label}</span>
        </button>
      {/each}
    </div>
    <!-- ONE button; the icon is chosen by the state, so there is no .icon-sun/.icon-moon CSS juggling -->
    <button class="theme" onclick={() => (ui.dark = !ui.dark)} aria-label="Toggle dark mode" title="Toggle dark mode">{ui.dark ? '☀️' : '🌙'}</button>
  </nav>

  <header class="hero" style:--tint={view.tint[ui.dark ? 1 : 0]}>
    <h1>{view.title}</h1>
    <!-- {@html} prints real HTML (we need <strong> here). Safe because this text is our own constant above. -->
    <p>{@html view.text}</p>
  </header>

  <main>
    {#each VIEWS as v (v.id)}
      {#if v.id === 'quiz' || v.id === 'wellness'}
        {#if ui.view === v.id}<v.page />{/if}
      {:else}
        <div hidden={ui.view !== v.id}><v.page /></div>
      {/if}
    {/each}
  </main>

  <footer>Crafted with care — every cup tells a story. &nbsp;|&nbsp; {TEAS.length} teas · {RECIPES.length} recipes</footer>
</div>

<Modal />

<style>
  .app { min-height: 100vh; display: flex; flex-direction: column; }
  main { flex: 1; }

  .navbar {
    position: sticky; top: 0; z-index: 100; display: flex; align-items: center; gap: var(--gap-s);
    height: 4rem; padding: 0 max(4%, env(safe-area-inset-left));
    background: var(--nav-bg); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border);
  }
  .brand { margin-right: auto; display: flex; align-items: center; gap: .4em; white-space: nowrap; font-size: var(--fs-l); font-weight: 700; color: var(--accent); letter-spacing: -.02em; }
  .leaf { font-size: 1.15em; }
  .tabs { display: flex; gap: var(--gap-s); }
  .tab { padding: .45em 1.1em; font-size: var(--fs-s); font-weight: 600; color: var(--muted); background: none; border: 2px solid transparent; border-radius: 999px; transition: var(--transition); white-space: nowrap; }
  .tab.on { background: var(--accent); color: var(--on-accent); border-color: var(--accent); }
  .ico { display: none; }
  .theme { width: var(--touch); height: var(--touch); flex-shrink: 0; font-size: var(--fs-l); line-height: 1; background: none; border: 2px solid var(--border); border-radius: 50%; transition: var(--transition); }
  @media (hover: hover) {
    .tab:not(.on):hover { color: var(--accent); border-color: var(--border); }
    .theme:hover { border-color: var(--accent2); }
  }

  .hero { text-align: center; padding: calc(var(--gap-l) * 2) 4% var(--gap-l); border-bottom: 1px solid var(--border);
          background: linear-gradient(135deg, var(--hero-start) 0%, var(--bg) 55%, var(--tint) 100%); }
  h1 { font-size: var(--fs-2xl); font-weight: 800; color: var(--accent); letter-spacing: -.03em; margin-bottom: .3em; }
  .hero p { max-width: 32.5rem; margin: 0 auto; font-size: var(--fs-m); color: var(--muted); line-height: 1.6; }

  footer { margin-top: auto; text-align: center; padding: var(--gap-l) 4% max(var(--gap-l), env(safe-area-inset-bottom)); font-size: var(--fs-xs); color: var(--muted); border-top: 1px solid var(--border); }

  /* PHONES (portrait): scrolling brand bar on top, tabs move to a fixed bar at the bottom within thumb reach */
  @media (max-width: 40em) {
    .navbar { position: static; height: 3.5rem; backdrop-filter: none; }
    .hero { padding: .75rem 4%; }
    h1 { font-size: var(--fs-xl); margin: 0; }
    .hero p { display: none; }                          /* the active tab already says where you are */
    .quiz-running .hero { display: none; }              /* question first while a quiz runs */
    .app { padding-bottom: calc(3.75rem + env(safe-area-inset-bottom)); }
    .tabs { position: fixed; inset: auto 0 0; z-index: 100; display: grid; grid-template-columns: repeat(6, 1fr); gap: 0;
            padding: 4px 6px calc(4px + env(safe-area-inset-bottom)); background: var(--nav-bg); backdrop-filter: blur(10px); border-top: 1px solid var(--border); }
    .tab { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 3.5rem; padding: 4px 2px;
           border: 0; border-radius: 12px; font-size: .75rem; line-height: 1.2; white-space: normal; text-align: center; }
    .tab.on { background: var(--tag-bg); color: var(--accent); }
    .ico { display: block; font-size: 1.4rem; line-height: 1; }
  }
  /* PHONES on their side: short screen, so no sticky bar and a tight hero */
  @media (max-height: 500px) {
    .navbar { position: static; height: 3.25rem; }
    .hero { padding: .6rem 4%; } .hero p { display: none; } h1 { font-size: var(--fs-xl); margin: 0; }
    .tab { padding: .4em .7em; }
  }
</style>
