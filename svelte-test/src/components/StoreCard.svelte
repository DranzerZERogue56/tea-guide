<!-- One shop card. OLD: two near-identical 20-line template strings ("has price" and "coming soon") + an inline
     onerror="this.parentElement.innerHTML=..." hack for broken pictures.

     SVELTE LESSONS
     - A component can keep its OWN state: `broken` belongs to this card only. When the image fails to load,
       `broken` becomes true and the emoji shows instead. No DOM surgery.
     - {#if data}...{:else}...{/if}: only the differing bits are branched, the rest is written once.
     - UNITS: this card sets one font-size; the body uses em, so a larger card text size scales padding and gaps. -->
<script>
  import Pill from './Pill.svelte';
  import { CAF } from '../lib/data.js';
  import { open } from '../lib/state.svelte.js';

  let { tea } = $props();
  // $derived (not plain const) so these follow `tea` if the prop ever changes
  const data = $derived(tea.data);
  const caf = $derived(CAF[tea.caffeine]);
  const findUrl = $derived(`https://www.uptontea.com/search/?q=${encodeURIComponent(tea.name)}`);
  let broken = $state(false);
</script>

<div class="store-card" class:pending={!data}>
  <div class="pic">
    {#if data && !broken}
      <img src={data.image} alt={tea.name} loading="lazy" onerror={() => (broken = true)} />
    {:else}
      <span class="fallback">{tea.emoji}</span>
    {/if}
    <span class="badge"><Pill tone={caf.tone}>{caf.short}</Pill></span>
  </div>
  <div class="body">
    <div class="name">{tea.name}</div>
    <div class="meta">{tea.origin} <b class="inline-caf" style:color="var(--{caf.tone}-fg)">{caf.short}</b></div>
    <div class="unit" class:soon={!data}>{data ? data.unit : 'Price data coming soon'}</div>
    <div class="price-row">
      {#if data}<span class="price">${data.price.toFixed(2)}</span><span class="meta">{data.store}</span>{:else}<span class="meta">—</span>{/if}
    </div>
    <div class="actions">
      <button class="detail" onclick={() => open('tea', tea.id)}>Details</button>
      <a class="buy" class:find={!data} href={data ? data.url : findUrl} target="_blank" rel="noopener">{data ? 'Buy Now ↗' : 'Find Online ↗'}</a>
    </div>
  </div>
</div>

<style>
  .store-card {
    font-size: var(--fs-m); display: flex; flex-direction: column; overflow: hidden;
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow);
    transition: var(--transition);
  }
  .pending { opacity: .8; }
  .pic { position: relative; aspect-ratio: 1; background: var(--tag-bg); display: grid; place-items: center; overflow: hidden; }
  img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s ease; }
  .fallback { font-size: 4em; line-height: 1; }
  .badge { position: absolute; left: .5em; bottom: .5em; font-size: .9em; }
  .body { padding: .9em 1em 1em; display: flex; flex-direction: column; flex: 1; gap: .25em; }
  .name { font-weight: 700; line-height: 1.3; }
  .meta { font-size: .8em; color: var(--muted); }
  .inline-caf { display: none; font-weight: 700; }
  .unit { font-size: .8em; color: var(--muted); margin-top: .2em; }
  .soon { font-style: italic; }
  .price-row { display: flex; align-items: baseline; gap: .5em; margin-top: .4em; }
  .price { font-size: 1.2em; font-weight: 800; color: var(--accent); }
  .actions { display: flex; gap: .5em; margin-top: auto; padding-top: .75em; }
  .buy, .detail {
    min-height: var(--touch); padding: 0 .8em; display: inline-flex; align-items: center; justify-content: center;
    border-radius: 8px; font-size: .85em; font-weight: 700; text-decoration: none; transition: var(--transition);
  }
  .buy { flex: 1; background: var(--accent); color: var(--on-accent); border: 0; }
  .find { background: var(--green); }
  .detail { background: transparent; color: var(--accent); border: 1.5px solid var(--accent); }
  @media (hover: hover) {
    .store-card:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(0,0,0,.12); }
    .store-card:hover img { transform: scale(1.04); }
    .buy:hover { background: var(--chip-active); }
    .detail:hover { background: var(--accent); color: var(--on-accent); }
  }
  /* Phones: a compact row (picture left, text right) instead of a tall card.
     `.body {display: contents}` lets its children join the card's grid directly. */
  @media (max-width: 40em) {
    .store-card { display: grid; grid-template-columns: 5.5em 1fr; column-gap: .75em; row-gap: 2px; padding: .75em; align-items: start; }
    .body { display: contents; }
    .pic { grid-row: 1 / span 4; width: 5.5em; height: 5.5em; aspect-ratio: auto; border-radius: 10px; }
    .fallback { font-size: 2.25em; }
    .badge { display: none; }
    .inline-caf { display: inline; margin-left: .5em; }
    .name { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .unit, .meta { font-size: .85em; margin-top: 0; }
    .price-row { margin-top: 2px; }
    .actions { grid-column: 1 / -1; padding-top: .5em; }
  }
</style>
