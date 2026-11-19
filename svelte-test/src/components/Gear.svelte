<!-- BREW GEAR. OLD: index.html lines 187-194 + app.js lines 1354-1477 (escHtml(), renderGearFilters(), renderGear(),
     initGear() ...) + ~170 lines of .gear-* CSS.

     SVELTE LESSONS
     - SAFETY FOR FREE: Svelte escapes every {text}, so the old escHtml() helper (used 20 times) is gone.
     - Counts per category are computed in $derived, so they could never go stale.
     - A colour per category lives in ONE data table (content.js) instead of 12 CSS rules. -->
<script>
  import Controls from './Controls.svelte';
  import Chips from './Chips.svelte';
  import Grid from './Grid.svelte';
  import Pill from './Pill.svelte';
  import { GEAR } from '../lib/data.js';
  import { GEAR_CATEGORIES } from '../lib/content.js';
  import { ui, open } from '../lib/state.svelte.js';

  let search = $state(''), category = $state('all');

  const CATS = [{ id: 'all', label: 'All' }, ...GEAR_CATEGORIES];
  const options = CATS.map(c => ({ id: c.id, label: `${c.label} (${c.id === 'all' ? GEAR.length : GEAR.filter(g => g.category === c.id).length})` }));
  const q = $derived(search.toLowerCase().trim());
  const shown = $derived(GEAR.filter(g =>
    (category === 'all' || g.category === category) &&
    (!q || [g.name, g.tagline, ...(g.bestFor || [])].join(' ').toLowerCase().includes(q))));

  // unknown categories fall back to "tools", like the old gearCatKnown()
  const cat = g => GEAR_CATEGORIES.find(c => c.id === g.category) ?? GEAR_CATEGORIES.find(c => c.id === 'tools');
  const color = g => cat(g).color[ui.dark ? 1 : 0];
</script>

<Controls bind:search placeholder="Search gear...">
  <Chips {options} bind:value={category} />
</Controls>

<Grid items={shown} min="min(100%, 16rem)" empty="No gear matches that search. Try a different word or pick another category.">
  {#snippet card(g)}
    <button class="card gear" style:--bar={color(g)} onclick={() => open('gear', g.id)}>
      <span class="emoji">{g.emoji}</span>
      <span class="text">
        <span class="name">{g.name}</span>
        <span class="desc">{g.tagline}</span>
        <span class="meta">
          <Pill><b style:color={color(g)}>●</b> {cat(g).label}</Pill>
          {#if g.priceRange}<b class="price">{g.priceRange}</b>{/if}
        </span>
        {#if g.bestFor?.length}<span class="best"><b>Best for:</b> {g.bestFor.join(', ')}</span>{/if}
      </span>
    </button>
  {/snippet}
</Grid>

<style>
  .text { display: flex; flex-direction: column; gap: .35em; min-width: 0; width: 100%; }
  .meta { display: flex; flex-wrap: wrap; align-items: center; gap: .4em .6em; margin-top: .25em; }
  .price { font-size: .9em; }
  .best { font-size: .85em; line-height: 1.45; color: var(--muted); }
  .best b { color: var(--text); }
  /* phones: emoji on the left, text on the right */
  @media (max-width: 40em) { .gear { flex-direction: row; gap: .85em; padding: .9em; } .gear .emoji { width: 1.2em; text-align: center; flex-shrink: 0; } }
</style>
