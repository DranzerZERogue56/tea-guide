<!-- TEA CATALOG. OLD: index.html lines 74-92 (markup) + app.js renderCatalog(), the search listener, the filter
     listeners and the card click wiring (~60 lines) + ~70 lines of .tea-* CSS.

     SVELTE LESSONS
     - $state: a variable Svelte watches. Assign to it and anything that reads it updates.
     - $derived: a value computed FROM other state. `shown` is re-filtered automatically whenever `search` or
       `filter` change. The old code had to remember to call renderCatalog() after every change.
     - The template builds the cards from `shown`; no innerHTML strings, and text is escaped for free. -->
<script>
  import Controls from './Controls.svelte';
  import Chips from './Chips.svelte';
  import Grid from './Grid.svelte';
  import Pill from './Pill.svelte';
  import { TEAS, CAF, cap } from '../lib/data.js';
  import { open } from '../lib/state.svelte.js';

  let search = $state('');
  let filter = $state('all');

  // Built with a loop-free table: [id, label, optional colour]
  const FILTERS = [['all', `All (${TEAS.length})`], ['high', 'High Caffeine', CAF.high.color], ['medium', 'Medium Caffeine', CAF.medium.color],
    ['low', 'Low Caffeine', CAF.low.color], ['none', 'Caffeine-Free', CAF.none.color], ['morning', 'Morning'], ['afternoon', 'Afternoon'],
    ['evening', 'Evening'], ['iced', 'Iced'], ['fruity', 'Fruity']].map(([id, label, color]) => ({ id, label, color }));

  const q = $derived(search.toLowerCase().trim());
  const shown = $derived(TEAS.filter(t =>
    (!q || [t.name, t.origin, t.flavor.join(' '), t.tags.join(' ')].some(s => s.toLowerCase().includes(q))) &&
    (filter === 'all' || t.caffeine === filter || t.bestTimes.includes(filter) || t.tags.includes(filter))));
</script>

<Controls bind:search placeholder="Search teas...">
  <Chips options={FILTERS} bind:value={filter} />
</Controls>

<!-- clamp(9rem, 22%, 16.5rem): about 4 columns on desktop, 2 on phones, 1 on very narrow screens -->
<Grid items={shown} min="clamp(9rem, 22%, 16.5rem)" empty="No teas found. Try a different search or filter.">
  {#snippet card(t)}
    <button class="card" style:--bar={t.color} onclick={() => open('tea', t.id)}>
      <span class="emoji">{t.emoji}</span>
      <span class="name">{t.name}</span>
      <span class="sub">{t.origin}</span>
      <span class="desc clamp">{t.desc}</span>
      <span class="tags">
        <Pill tone={CAF[t.caffeine].tone}>{CAF[t.caffeine].label}</Pill>
        {#each t.bestTimes as time}<Pill tone="green">{cap(time)}</Pill>{/each}
      </span>
    </button>
  {/snippet}
</Grid>
