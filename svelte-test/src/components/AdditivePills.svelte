<!-- "🍯 Honey" pills for a recipe's additives. Used by the recipe card AND the recipe modal.
     OLD: the same .map(aid => ADDITIVES.find(...)) was written out three times in app.js.
     `max` lets the card show 4 then "+N more", while the modal shows them all. -->
<script>
  import Pill from './Pill.svelte';
  import { ADD } from '../lib/content.js';
  let { ids, max = Infinity } = $props();
  const known = $derived(ids.filter(id => ADD[id]));   // $derived: recalculates only when `ids` changes
</script>

{#each known.slice(0, max) as id}
  <Pill>{ADD[id].emoji} {ADD[id].name}</Pill>
{/each}
{#if known.length > max}<Pill>+{known.length - max} more</Pill>{/if}
