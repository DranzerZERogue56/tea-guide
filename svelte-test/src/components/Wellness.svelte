<!-- TEA REMEDY GUIDE. OLD: index.html lines 196-220 + app.js lines 1135-1224 (resetWellness(), renderWellnessAilments(),
     showWellnessResult() - a 70-line template string) + ~230 lines of .wellness/.ailment/.remedy CSS.

     SVELTE LESSONS
     - Two "screens" (pick a symptom / see remedies) are just {#if picked}...{:else}...{/if}. The old code
       toggled 'hidden' on two divs by hand. `picked = null` is "Back to symptoms".
     - Teas and recipes share one card layout, so we first turn both into the same plain object shape
       ({emoji, name, hint, line, why, color, go}) and draw them with ONE snippet.
     - {#snippet remedy(r)} is a reusable block, like a function that returns markup. -->
<script>
  import { TEAS, RECIPES, byId } from '../lib/data.js';
  import { AILMENTS, AILMENT_RECIPES, ADD } from '../lib/content.js';
  import { open } from '../lib/state.svelte.js';

  let picked = $state(null);   // null = symptom list, otherwise an ailment object

  // index i lines up each id with its written reason, so look up first, THEN drop the missing ones
  const teaCards = $derived((picked?.teas ?? []).map((id, i) => ({ t: byId(TEAS, id), why: picked.reasons[i] })).filter(x => x.t).map(({ t, why }) => ({
    emoji: t.emoji, name: t.name, hint: 'View tea', why, color: t.color,
    line: `Brew ${t.brew.temp} · steep ${t.brew.time} · ${t.brew.amount}`, go: () => open('tea', t.id) })));
  const mix = $derived(AILMENT_RECIPES[picked?.id] ?? { ids: [], reasons: [] });
  const recipeCards = $derived(mix.ids.map((id, i) => ({ r: byId(RECIPES, id), why: mix.reasons[i] })).filter(x => x.r).map(({ r, why }) => ({
    emoji: r.emoji, name: r.name, hint: 'View recipe', why, color: '#7c5cbf',
    line: `${r.additives.slice(0, 3).map(a => ADD[a] && `${ADD[a].emoji} ${ADD[a].name}`).filter(Boolean).join(' · ')} · ${r.time}`, go: () => open('recipe', r.id) })));
</script>

<div class="wrap">
  <div class="warn">
    <span class="warn-icon">⚕️</span>
    <p><strong>Medical Disclaimer</strong> Tea is a supportive wellness aid, not a substitute for medical treatment. These recommendations are for general comfort and wellbeing only. Always follow your doctor's advice and take prescribed medication as directed. If symptoms are severe, worsening, or persistent, seek professional medical care immediately.</p>
  </div>

  {#if !picked}
    <h2>What are you experiencing?</h2>
    <p class="sub">Select your primary symptom and we'll suggest the most helpful teas.</p>
    <div class="ailments">
      {#each AILMENTS as a (a.id)}
        <button class="ailment" onclick={() => (picked = a)}>
          <span class="a-emoji">{a.emoji}</span>
          <b>{a.label}</b>
          <span class="a-desc">{a.desc}</span>
        </button>
      {/each}
    </div>
  {:else}
    <button class="btn ghost back" onclick={() => (picked = null)}>← Back to symptoms</button>
    <div class="result-head">
      <span class="r-emoji">{picked.emoji}</span>
      <div><h2>Remedies for {picked.label}</h2><p class="sub">{picked.desc}</p></div>
    </div>

    <h3>🍵 Recommended Teas</h3>
    <div class="list">{#each teaCards as r}{@render remedy(r)}{/each}</div>

    {#if recipeCards.length}
      <h3>🧪 Healing Mixology Drinks</h3>
      <p class="sub">These recipes combine therapeutic ingredients — honey, ginger, herbs, and more — that directly target your symptoms.</p>
      <div class="list">{#each recipeCards as r}{@render remedy(r)}{/each}</div>
    {/if}
  {/if}
</div>

{#snippet remedy(r)}
  <button class="remedy" style:--c={r.color} onclick={r.go}>
    <span class="head">
      <span class="r-emoji">{r.emoji}</span>
      <span><b class="r-name">{r.name} <span class="hint">↗ {r.hint}</span></b><br /><span class="line">{r.line}</span></span>
    </span>
    <span class="why">{r.why}</span>
  </button>
{/snippet}

<style>
  .wrap { width: 92%; max-width: 56.25rem; margin: 0 auto; padding: var(--gap-l) 0 calc(var(--gap-l) * 3); }
  h2 { font-size: var(--fs-xl); font-weight: 800; color: var(--accent); line-height: 1.2; }
  h3 { font-size: var(--fs-m); margin: var(--gap-l) 0 var(--gap-s); padding-bottom: var(--gap-s); border-bottom: 2px solid var(--border); }
  .sub { color: var(--muted); font-size: var(--fs-s); line-height: 1.5; margin: .25rem 0 var(--gap-m); }

  /* disclaimer: one em-based box. font-size set once; icon, padding and heading scale from it */
  .warn { display: flex; gap: .9em; font-size: var(--fs-s); line-height: 1.6; padding: 1em 1.2em; margin-bottom: var(--gap-l);
          background: var(--warn-bg); border: 1.5px solid var(--warn-bd); border-radius: var(--radius); color: var(--warn-fg); }
  .warn-icon { font-size: 1.7em; line-height: 1; }
  .warn strong { display: block; font-size: .9em; text-transform: uppercase; letter-spacing: .06em; color: var(--warn-strong); }

  .ailments { display: grid; gap: var(--gap-m); grid-template-columns: repeat(auto-fill, minmax(min(100%, clamp(9rem, 22%, 11rem)), 1fr)); }
  .ailment { font-size: var(--fs-s); display: flex; flex-direction: column; align-items: center; text-align: center; gap: .4em; padding: 1.2em .8em;
             background: var(--surface); border: 2px solid var(--border); border-radius: 16px; box-shadow: var(--shadow); transition: var(--transition); }
  .a-emoji { font-size: 2.4em; line-height: 1; }
  .ailment b { color: var(--accent); }
  .a-desc { font-size: .85em; color: var(--muted); line-height: 1.4; }

  .back { margin-bottom: var(--gap-l); }
  .result-head { display: flex; align-items: center; gap: var(--gap-m); margin-bottom: var(--gap-l); }
  .r-emoji { font-size: var(--icon-m); flex-shrink: 0; line-height: 1; }
  .result-head .r-emoji { font-size: var(--icon-l); }
  .list { display: flex; flex-direction: column; gap: var(--gap-m); }

  .remedy { font-size: var(--fs-s); display: flex; flex-direction: column; gap: .5em; text-align: left; padding: 1.1em 1.3em;
            background: var(--surface); border: 2px solid var(--border); border-left: 5px solid var(--c); border-radius: var(--radius);
            box-shadow: var(--shadow); transition: var(--transition); }
  .head { display: flex; align-items: center; gap: .85em; }
  .r-name { font-size: 1.1em; color: var(--c, var(--accent)); }
  .line { font-size: .85em; color: var(--muted); }
  .why { line-height: 1.65; padding-top: .4em; border-top: 1px solid var(--border); }
  .hint { font-size: .8em; font-weight: 600; color: var(--accent2); margin-left: .3em; opacity: 1; transition: opacity var(--transition); }
  @media (hover: hover) {
    .ailment:hover { border-color: var(--accent2); transform: translateY(-2px); }
    .remedy:hover { border-color: var(--c); box-shadow: 0 8px 28px rgba(0,0,0,.11); transform: translateY(-2px); }
    .hint { opacity: 0; }                         /* mouse users see the hint on hover; touch screens always see it */
    .remedy:hover .hint { opacity: 1; }
  }
</style>
