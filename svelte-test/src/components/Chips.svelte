<!-- ONE row of filter buttons. Replaces five hand-written button rows in index.html AND the five matching
     querySelectorAll(...).forEach(addEventListener) blocks in app.js (catalog, mixology, store caffeine,
     store price, gear), plus the additive chips.

     SVELTE LESSONS
     - $bindable: `bind:value` in the parent connects the parent's variable to `value` here. When a chip is
       clicked we just assign `value = ...` and the parent sees it. No event wiring, no "remove .active from all".
     - {#each options as o (o.id)}: a loop in the markup. The (o.id) is a "key" so Svelte can match items up.
     - class:on={condition}: adds the class `on` only while the condition is true (old code: classList.toggle).
     - style:--c={o.color}: sets a CSS variable per button, so colour-coded chips need no extra CSS rules
       (the old file had 8 rules like [data-filter="high"].active). -->
<script>
  // toggle: clicking the active chip clears it (used by the additive strip)
  let { options, value = $bindable(), toggle = false } = $props();
</script>

<div class="chips">
  {#each options as o (o.id)}
    <button class="chip" class:on={value === o.id} style:--c={o.color} style:--t={o.color && '#fff'} title={o.title}
            onclick={() => (value = toggle && value === o.id ? null : o.id)}>{o.label}</button>
  {/each}
</div>

<style>
  .chips { display: flex; flex-wrap: wrap; gap: var(--gap-s); }
  .chip {
    font-size: var(--fs-s); font-weight: 600; line-height: 1.4; white-space: nowrap;
    padding: .4em 1em; min-height: 2.1em;          /* em: grows with the chip's own text */
    border: 1.5px solid var(--border); border-radius: 999px;
    background: var(--surface); color: var(--muted); transition: var(--transition);
  }
  .on {
    background: var(--c, var(--chip-active)); border-color: var(--c, var(--chip-active));
    color: var(--t, var(--on-accent));              /* coloured chips keep white text in both themes */
    box-shadow: 0 2px 10px color-mix(in srgb, var(--c, var(--accent2)) 35%, transparent);
    transform: translateY(-1px);
  }
  @media (hover: hover) {
    .chip:not(.on):hover { border-color: var(--accent2); color: var(--accent); background: var(--tag-bg); transform: translateY(-1px); }
  }
  /* touch screens: 44px targets, and one scrollable row instead of wrapping onto many lines */
  @media (pointer: coarse), (max-width: 40em) {
    .chip { min-height: var(--touch); }
    .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain;
             padding: 6px 28px 10px 6px; margin: -6px -6px -10px;
             mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
    .chips::-webkit-scrollbar { display: none; }
  }
</style>
