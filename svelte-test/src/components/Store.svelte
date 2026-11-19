<!-- STORE. OLD: index.html lines 155-185 + app.js renderStore() and 5 listeners (~110 lines) + ~230 lines of
     .store-* CSS (a third of it phone overrides).

     SVELTE LESSONS
     - <select bind:value={sort}>: binding works on dropdowns too; no 'change' listener.
     - A lookup table (RANGES) of small functions replaces the priceInRange() if-chain.
     - $derived can chain: `shown` is built from `items`, and the count text is built from `shown`. -->
<script>
  import Controls from './Controls.svelte';
  import Chips from './Chips.svelte';
  import Grid from './Grid.svelte';
  import StoreCard from './StoreCard.svelte';
  import { TEAS, STORE, CAF } from '../lib/data.js';

  let search = $state(''), caffeine = $state('all'), price = $state('all'), sort = $state('name');

  const CAFFEINE = [{ id: 'all', label: 'All' }, ...['high', 'medium', 'low', 'none'].map(id => ({ id, label: id === 'none' ? 'Caffeine-Free' : `${id[0].toUpperCase()}${id.slice(1)} Caffeine`, color: CAF[id].color }))];
  const PRICES = [['all', 'All'], ['under10', 'Under $10', '#1a7a4a'], ['10to20', '$10 – $20', '#2a6a9a'], ['20to35', '$20 – $35', '#7a5aaa'], ['over35', '$35+', '#aa4a2a']]
    .map(([id, label, color]) => ({ id, label, color }));
  const RANGES = { all: () => true, under10: p => p < 10, '10to20': p => p >= 10 && p <= 20, '20to35': p => p > 20 && p <= 35, over35: p => p > 35 };
  const SORTS = { name: (a, b) => a.name.localeCompare(b.name),
    'price-asc': (a, b) => (a.data?.price ?? 999) - (b.data?.price ?? 999),
    'price-desc': (a, b) => (b.data?.price ?? 0) - (a.data?.price ?? 0) };

  // Each tea paired with its store entry (or undefined = "price coming soon")
  const items = TEAS.map(t => ({ ...t, data: STORE[t.id] }));
  const q = $derived(search.toLowerCase().trim());
  const shown = $derived(items
    .filter(t => (caffeine === 'all' || t.caffeine === caffeine) &&
      (!q || t.name.toLowerCase().includes(q) || t.origin.toLowerCase().includes(q)) &&
      (price === 'all' || (t.data && RANGES[price](t.data.price))))
    .sort(SORTS[sort]));
</script>

<Controls bind:search placeholder="Search teas...">
  <Chips options={CAFFEINE} bind:value={caffeine} />
  <div class="row"><span class="label">Price:</span><Chips options={PRICES} bind:value={price} /></div>
  <div class="row">
    <span class="label">Sort:</span>
    <select bind:value={sort}>
      <option value="name">Name (A–Z)</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
    </select>
    <span class="count">{shown.length} tea{shown.length === 1 ? '' : 's'}</span>
  </div>
</Controls>

<Grid items={shown} min="min(100%, 15rem)" max="87.5rem" empty="No teas match. Try a different search or filter.">
  {#snippet card(t)}<StoreCard tea={t} />{/snippet}
</Grid>

<style>
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--gap-s); min-width: 0; }
  select { min-height: var(--touch); padding: 0 .75em; font-size: max(1rem, var(--fs-s)); border: 1.5px solid var(--border); border-radius: 8px; background: var(--surface); }
  .count { margin-left: auto; color: var(--muted); font-size: var(--fs-s); }
</style>
