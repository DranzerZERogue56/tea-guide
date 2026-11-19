<!-- A small rounded label. Replaces FIVE old CSS classes (.tag, .mix-badge, .additive-pill, .gear-badge,
     .store-caffeine-badge) that all drew the same pill in slightly different ways.

     SVELTE LESSONS
     - $props() is how a component receives inputs. `tone = 'plain'` is a default value.
     - `children` is whatever you write between <Pill> and </Pill>; {@render children()} draws it there.
     - <style> here is SCOPED: Svelte adds a hidden class so these rules can never leak onto other elements.
     - Em sizes: font-size is set once on .pill (in rem via a token); padding is em, so a bigger pill gets bigger padding. -->
<script>
  let { tone = 'plain', children } = $props();
</script>

<span class="pill {tone}">{@render children()}</span>

<style>
  .pill {
    display: inline-flex; align-items: center; gap: .3em;
    font-size: var(--fs-xs); font-weight: 600; line-height: 1.3; white-space: nowrap;
    padding: .22em .7em; border-radius: 999px;
    background: var(--bg-t); color: var(--fg-t); border: 1px solid var(--bd-t);
  }
  .plain  { --bg-t: var(--tag-bg);    --fg-t: var(--accent);       --bd-t: var(--border); }
  .amber  { --bg-t: var(--amber-bg);  --fg-t: var(--amber-fg);     --bd-t: var(--amber-bd); }
  .yellow { --bg-t: var(--yellow-bg); --fg-t: var(--yellow-fg);    --bd-t: var(--yellow-bd); }
  .green  { --bg-t: var(--green-bg);  --fg-t: var(--green-fg);     --bd-t: var(--green-bd); }
  .blue   { --bg-t: var(--blue-bg);   --fg-t: var(--blue-fg);      --bd-t: var(--blue-bd); }
</style>
