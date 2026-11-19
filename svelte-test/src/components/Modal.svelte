<!-- THE POP-UP (tea details, recipe details, gear details). OLD: index.html lines 222-228 + app.js openTeaModal(),
     openRecipeModal(), openGearModal(), openModal(), closeModal(), the serving-button click handler and
     servingSelectorHTML() (~170 lines of template strings) + ~180 lines of .modal-* CSS.

     SVELTE LESSONS
     - {#if ui.modal}: the whole pop-up exists only while ui.modal is set. Opening = setting it, closing = null.
     - {@const tea = ...} makes a local value inside a block, so we look the item up once.
     - Serving picker: `ui.servings` is shared state. {scale(amount, ui.servings)} re-runs by itself when you
       press 2, so the old code that found '#modal-brew-amount' and rewrote its textContent is gone.
     - <svelte:window onkeydown> attaches the Escape key listener and removes it for us.
     - role="dialog" / aria-modal tell screen readers this is a dialog.
     - UNITS: .sheet sets font-size ONCE; headings, lists and boxes below use em, so they all grow together. -->
<script>
  import Pill from './Pill.svelte';
  import AdditivePills from './AdditivePills.svelte';
  import { TEAS, RECIPES, GEAR, CAF, byId, cap } from '../lib/data.js';
  import { GEAR_CATEGORIES } from '../lib/content.js';
  import { scale } from '../lib/scale.js';
  import { ui, close } from '../lib/state.svelte.js';

  const m = $derived(ui.modal);
  const tea = $derived(m?.kind === 'tea' ? byId(TEAS, m.id) : null);
  const recipe = $derived(m?.kind === 'recipe' ? byId(RECIPES, m.id) : null);
  const gear = $derived(m?.kind === 'gear' ? byId(GEAR, m.id) : null);
  const base = $derived(recipe && byId(TEAS, recipe.baseTea));
  const gearCat = $derived(gear && (GEAR_CATEGORIES.find(c => c.id === gear.category) ?? GEAR_CATEGORIES.find(c => c.id === 'tools')));
  const gearColor = $derived(gearCat?.color[ui.dark ? 1 : 0]);
  const DIFF = { easy: 'var(--green)', medium: 'var(--amber-fg)', hard: 'var(--red)' };
</script>

<svelte:window onkeydown={e => e.key === 'Escape' && close()} />

{#if m && (tea || recipe || gear)}
  <div class="overlay" role="presentation" onclick={e => e.target === e.currentTarget && close()}>
    <div class="sheet" role="dialog" aria-modal="true">
      <button class="close" onclick={close} aria-label="Close">×</button>

      {#if tea}
        <span class="emoji">{tea.emoji}</span>
        <h2>{tea.name}</h2>
        <div class="origin">Origin: {tea.origin}</div>
        <p class="desc">{tea.desc}</p>
        <div class="stats">
          <div class="box"><div class="label">Caffeine</div><b>{tea.caffeineLabel}</b></div>
          <div class="box"><div class="label">Best Time</div><b>{tea.bestTimes.map(cap).join(', ')}</b></div>
          <div class="box"><div class="label">Flavour</div><b>{tea.flavor.slice(0, 2).map(cap).join(', ')}</b></div>
        </div>
        <div class="label title">Health Benefits</div>
        <ul>{#each tea.benefits as b}<li>{b}</li>{/each}</ul>
        <div class="label title">Brewing Guide</div>
        {@render servings()}
        <div class="brew">
          <div class="box"><div class="label">Temperature</div><b>{tea.brew.temp}</b></div>
          <div class="box"><div class="label">Steep Time</div><b>{tea.brew.time}</b></div>
          <div class="box"><div class="label">Amount</div><b>{scale(tea.brew.amount, ui.servings)}</b></div>
        </div>
        <div class="label title">Tags</div>
        <div class="pills">{#each tea.tags as t}<Pill>{cap(t)}</Pill>{/each}</div>

      {:else if recipe}
        <div class="head">
          <span class="emoji">{recipe.emoji}</span>
          <div>
            <h2>{recipe.name}</h2>
            <div class="origin">Base: {base?.emoji} {recipe.baseTeaName}</div>
            <div class="pills meta">
              <Pill tone={recipe.category === 'milk' ? 'amber' : 'blue'}>{recipe.liquidEmoji} {recipe.liquid}</Pill>
              {#each recipe.mood as mood}<Pill>{cap(mood)}</Pill>{/each}
              <span>⏱ {recipe.time}</span>
              <span style:color={DIFF[recipe.difficulty.toLowerCase()]}>{recipe.difficulty}</span>
            </div>
          </div>
        </div>
        <p class="desc">{recipe.desc}</p>
        <div class="label title">Additives Used</div>
        <div class="pills"><AdditivePills ids={recipe.additives} /></div>
        <div class="label title">Ingredients</div>
        {@render servings()}
        <ul>{#each recipe.ingredients as i}<li>{scale(i, ui.servings)}</li>{/each}</ul>
        <div class="label title">Instructions</div>
        <ol>{#each recipe.steps as s}<li>{s}</li>{/each}</ol>
        <div class="tip"><span class="label tip-label">Pro Tip</span><span>{recipe.tip}</span></div>

      {:else if gear}
        <span class="emoji">{gear.emoji}</span>
        <h2>{gear.name}</h2>
        <div class="origin meta">
          <Pill><b style:color={gearColor}>●</b> {gearCat.label}</Pill>
          {#if gear.priceRange}<b>{gear.priceRange}</b>{/if}
        </div>
        <p class="desc">{gear.desc}</p>
        {#if gear.bestFor?.length}<div class="label title">Best for</div><ul>{#each gear.bestFor as b}<li>{b}</li>{/each}</ul>{/if}
        {#if gear.funFact}<div class="fact" style:--c={gearColor}><span class="label">Fun fact</span><span>{gear.funFact}</span></div>{/if}
        {#if gear.tips?.length}<div class="label title">Tips</div><ul>{#each gear.tips as t}<li>{t}</li>{/each}</ul>{/if}
        <div class="label title">Where to buy</div>
        <div class="shops">
          {#each gear.shops ?? [] as s}
            <div class="shop">
              <div><b>{s.store}</b>{#if typeof s.price === 'number'}<div class="muted">${s.price.toFixed(2)}</div>{/if}</div>
              <a class="buy" href={s.url} target="_blank" rel="noopener noreferrer">Buy at {s.store} ↗</a>
            </div>
          {:else}
            <p class="soon">Price and shops coming soon.</p>
          {/each}
        </div>
      {/if}
    </div>
  </div>
{/if}

<!-- A snippet defined once, drawn twice (tea + recipe). Old code: servingSelectorHTML(). -->
{#snippet servings()}
  <div class="servings">
    <span class="label">Servings</span>
    {#each [1, 2, 3, 4] as n}
      <button class="dot" class:on={ui.servings === n} onclick={() => (ui.servings = n)}>{n}</button>
    {/each}
  </div>
{/snippet}

<style>
  .overlay { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; padding: var(--gap-m); background: rgba(30,15,5,.45); backdrop-filter: blur(4px); }
  .sheet {
    --pad: clamp(1.25rem, 1rem + 1.5vw, 2rem);
    font-size: var(--fs-m); width: 100%; max-width: 38.75rem; max-height: 90dvh; overflow-y: auto; padding: var(--pad);
    background: var(--surface); border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,.2);
  }
  /* sticky = stays put while the sheet scrolls; the negative margins pull it into the corner without moving the content */
  .close { position: sticky; top: .5rem; z-index: 2; display: block; width: var(--touch); height: var(--touch); margin: calc(.5rem - var(--pad)) calc(.5rem - var(--pad)) calc(var(--touch) * -1) auto;
           border: 0; border-radius: 50%; background: var(--tag-bg); box-shadow: 0 0 0 1px var(--border); color: var(--muted); font-size: 1.6rem; line-height: 1; }

  .emoji { font-size: var(--icon-l); line-height: 1.1; display: block; margin-bottom: .1em; }
  h2 { font-size: 1.7em; font-weight: 800; color: var(--accent); line-height: 1.2; }
  .origin { font-size: .9em; color: var(--muted); margin: .2em 0 1em; }
  .desc { line-height: 1.65; margin-bottom: 1.4em; }
  .title { margin: 1.3em 0 .6em; }
  .muted { color: var(--muted); }

  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr)); gap: .8em; }
  .stats .box:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .brew { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6em; text-align: center; }
  .box { background: var(--tag-bg); border: 1px solid var(--border); border-radius: 12px; padding: .8em .9em; }
  .box .label { margin-bottom: .25em; font-size: .8em; }
  .box b { color: var(--accent); font-size: .95em; }

  ul, ol { display: flex; flex-direction: column; gap: .5em; }
  ul { list-style: none; } ol { padding-left: 1.4em; }
  li { line-height: 1.55; }
  ul li { padding-left: 1.2em; position: relative; }
  ul li::before { content: '•'; position: absolute; left: 0; color: var(--accent2); font-weight: 700; }

  .pills { display: flex; flex-wrap: wrap; align-items: center; gap: .4em; }
  .meta { gap: .4em .75em; }
  .head { display: flex; gap: 1em; align-items: flex-start; }
  .head .emoji { margin: 0; }

  .servings { display: flex; align-items: center; gap: .5em; margin-bottom: .8em; }
  .servings .label { margin-right: .3em; }
  .dot { width: var(--touch); height: var(--touch); border-radius: 50%; border: 2px solid var(--border); background: var(--tag-bg); color: var(--muted); font-weight: 700; transition: var(--transition); }
  .dot.on { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
  @media (hover: hover) { .dot:not(.on):hover { border-color: var(--accent2); color: var(--accent2); } }

  .tip, .fact { display: flex; gap: .75em; margin-top: 1.4em; padding: .9em 1em; border-radius: 12px; font-size: .92em; }
  .tip { background: var(--tip-bg); border: 1px solid var(--tip-bd); align-items: flex-start; }
  .tip-label { color: var(--accent2); white-space: nowrap; font-weight: 800; }
  .fact { flex-direction: column; gap: .3em; background: var(--tag-bg); border: 1px solid var(--border); border-left: 4px solid var(--c); }
  .fact .label { color: var(--accent); }

  .shops { display: flex; flex-direction: column; gap: .6em; }
  .shop { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5em .75em; padding: .7em .9em; background: var(--tag-bg); border: 1px solid var(--border); border-radius: 12px; }
  .buy { display: inline-flex; align-items: center; justify-content: center; min-height: var(--touch); padding: 0 1.1em; border-radius: 999px; background: var(--accent); color: var(--on-accent); font-weight: 700; font-size: .92em; text-decoration: none; text-align: center; }
  @media (hover: hover) { .buy:hover { background: var(--chip-active); } }
  .soon { padding: .7em .9em; background: var(--tag-bg); border: 1px dashed var(--border); border-radius: 12px; color: var(--muted); }

  /* Phones: the pop-up becomes a bottom sheet, thumb-friendly */
  @media (max-width: 40em) {
    .overlay { padding: 0; place-items: end stretch; }
    .sheet { max-height: 92dvh; border-radius: 24px 24px 0 0; max-width: none; padding-bottom: max(var(--pad), env(safe-area-inset-bottom)); }
    .head { flex-direction: column; }
    .shop { flex-direction: column; align-items: stretch; }
  }
</style>
