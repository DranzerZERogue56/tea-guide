<!-- MIXOLOGY (51 recipes). OLD: index.html lines 94-115 + app.js renderAdditives(), renderMixology(), 3 listeners
     (~90 lines) + the .mix-* / .additive-* CSS.

     SVELTE LESSONS
     - Three filters (search, category chips, additive) are three $state variables; ONE $derived combines them.
     - Optional chaining in markup: {tea?.emoji}. Missing base tea just renders nothing.
     - <span class={...}> and style:color: dynamic attributes, no string building. -->
<script>
  import Controls from './Controls.svelte';
  import Chips from './Chips.svelte';
  import Grid from './Grid.svelte';
  import Pill from './Pill.svelte';
  import AdditivePills from './AdditivePills.svelte';
  import { TEAS, RECIPES, byId, cap } from '../lib/data.js';
  import { ADDITIVES } from '../lib/content.js';
  import { open } from '../lib/state.svelte.js';

  let search = $state(''), category = $state('all'), additive = $state(null);

  const CATEGORIES = [['all', `All (${RECIPES.length})`], ['milk', 'Milk-Based'], ['water', 'Water-Based'], ['iced', 'Iced'],
    ['warming', 'Warming'], ['relaxing', 'Relaxing'], ['energizing', 'Energizing']].map(([id, label]) => ({ id, label }));
  // title = the tooltip that used to be the title="" attribute in a template string
  const ADDITIVE_CHIPS = ADDITIVES.map(a => ({ id: a.id, label: `${a.emoji} ${a.name}`, title: a.desc }));
  const DIFFICULTY = { easy: 'var(--green)', medium: 'var(--amber-fg)', hard: 'var(--red)' };

  const q = $derived(search.toLowerCase().trim());
  const shown = $derived(RECIPES.filter(r =>
    (!q || [r.name, r.baseTeaName, r.desc].some(s => s.toLowerCase().includes(q))) &&
    (category === 'all' || r.category === category || r.mood.includes(category)) &&
    (!additive || r.additives.includes(additive))));
</script>

<Controls bind:search placeholder="Search recipes...">
  <Chips options={CATEGORIES} bind:value={category} />
</Controls>

<section class="strip">
  <div class="label">Filter by Additive</div>
  <Chips options={ADDITIVE_CHIPS} bind:value={additive} toggle />
</section>

<Grid items={shown} min="min(100%, 18rem)" empty="No recipes match. Try different filters.">
  {#snippet card(r)}
    {@const tea = byId(TEAS, r.baseTea)}
    <button class="card" onclick={() => open('recipe', r.id)}>
      <span class="top">
        <span class="emoji">{r.emoji}</span>
        <span class="badges">
          <Pill tone={r.category === 'milk' ? 'amber' : 'blue'}>{r.liquidEmoji} {r.liquid}</Pill>
          {#each r.mood as m}<Pill>{cap(m)}</Pill>{/each}
        </span>
      </span>
      <span class="name">{r.name}</span>
      <span class="sub">Base: {tea?.emoji} {r.baseTeaName}</span>
      <span class="desc clamp">{r.desc}</span>
      <span class="tags"><AdditivePills ids={r.additives} max={4} /></span>
      <span class="meta">
        <span>⏱ {r.time}</span>
        <span>👤 {r.servings} serving{r.servings > 1 ? 's' : ''}</span>
        <span style:color={DIFFICULTY[r.difficulty.toLowerCase()]}>{r.difficulty}</span>
      </span>
    </button>
  {/snippet}
</Grid>

<style>
  .strip { width: 92%; max-width: 68.75rem; margin: var(--gap-l) auto 0; display: grid; gap: var(--gap-s); }
  /* Snippet markup belongs to THIS component, so these scoped rules reach it. */
  .top { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--gap-s); width: 100%; }
  .badges { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .3em; }
  .meta { display: flex; flex-wrap: wrap; gap: .3em .9em; font-size: .85em; font-weight: 600; color: var(--muted); }
</style>
