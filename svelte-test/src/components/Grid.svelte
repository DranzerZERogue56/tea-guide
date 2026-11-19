<!-- The responsive card grid used by Catalog, Mixology, Store and Gear. OLD: four separate CSS blocks
     (.tea-grid .mix-grid .store-grid .gear-grid) plus ~12 media-query overrides, and four near-identical
     "No teas found" strings in app.js.

     SVELTE LESSONS
     - {#each items as item (item.id)} ... {:else} ... {/each}: the {:else} part shows when the list is empty.
     - `card` is a SNIPPET: a chunk of markup the parent passes in, written as {#snippet card(item)} ... {/snippet}.
       {@render card(item)} draws it once per item. So Grid knows layout, the parent knows what a card looks like.
     - Layout in %: the grid is 92% wide, up to a cap. `min` is the narrowest a column may get; the browser
       fits as many columns as it can (auto-fill), so phones get fewer columns without a media query. -->
<script>
  let { items, card, min = '16rem', max = '68.75rem', empty = 'Nothing matches. Try a different search or filter.' } = $props();
</script>

<section class="grid" style:--min={min} style:--max={max}>
  {#each items as item (item.id)}
    {@render card(item)}
  {:else}
    <p class="empty">{empty}</p>
  {/each}
</section>

<style>
  .grid {
    width: 92%; max-width: var(--max); margin: var(--gap-l) auto calc(var(--gap-l) * 2);
    display: grid; gap: var(--gap-l);
    grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--min)), 1fr));
  }
  .empty { grid-column: 1 / -1; text-align: center; color: var(--muted); padding: calc(var(--gap-l) * 2) 0; }
</style>
