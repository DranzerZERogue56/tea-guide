<!-- The search box + filter area at the top of Catalog, Mixology, Store and Gear.
     OLD: the same <section class="controls"> + <input> was copy-pasted 4 times in index.html.

     SVELTE LESSONS
     - bind:value={search}: two-way binding. Typing updates `search`; changing `search` updates the box.
       (old code: addEventListener('input', e => { searchQuery = e.target.value ... renderCatalog() }))
     - `children` is the content the parent puts inside <Controls>...</Controls> (chips, sort menu, etc.).
     - Layout: width in %, so the box shrinks with the screen and never needs a media query. -->
<script>
  let { search = $bindable(''), placeholder, children } = $props();
</script>

<section class="controls">
  <input type="search" bind:value={search} {placeholder} aria-label={placeholder} />
  {@render children?.()}
</section>

<style>
  .controls {
    width: 92%; max-width: 68.75rem; margin: var(--gap-l) auto 0;
    padding: var(--gap-m) var(--gap-l); display: flex; flex-direction: column; gap: var(--gap-m);
    background: var(--controls-bg); border: 1px solid var(--border); border-radius: var(--radius);
    backdrop-filter: blur(6px);
  }
  input {
    width: 100%; max-width: 26rem; min-height: var(--touch); padding: 0 1.1em;
    font-size: max(1rem, var(--fs-s));            /* 16px minimum stops iOS zooming in on focus */
    border: 1.5px solid var(--border); border-radius: 999px; background: var(--surface); outline: none;
  }
  input:focus { border-color: var(--accent2); box-shadow: 0 0 0 3px rgba(192,123,60,.12); }
</style>
