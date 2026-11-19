# Tea Guide in Svelte: what changed and why

The old site is three hand-written files that fight each other. `index.html` holds empty boxes, `app.js` fills them by gluing strings together (`innerHTML`) and re-draws by hand after every click, and `style.css` styles it all from far away. Svelte lets one `.svelte` file hold the markup, the logic and the style for one piece of the page. A compiler turns that into small plain JavaScript.

`index-clone.html` and `style-clone.css` are untouched copies of the old files, kept here as the "before". The real site in the folder above is untouched too.

## Run it
```
cd svelte-test
npm run dev        # live preview while you edit
npm run build      # makes the precompiled files in dist/
```

## Size (about 55% fewer lines, comments included)
| | Old | New |
|---|---|---|
| index.html + app.js + style.css (without the quiz/ailment data, which is copied as is) | about 2,785 lines | 1,253 lines |

## Where every old piece went
| Old | New | What changed |
|---|---|---|
| 14 `<script>` tags for data | `lib/data.js` + `vite.config.js` | Normal `import`s. A 6-line plugin adds `export` to the data files while loading, so `../data` is not edited. |
| Loose `let` variables + `switchView()` | `lib/state.svelte.js` | One `$state` object. Write `ui.view = 'quiz'` and the page follows. |
| 6 copy-pasted `<header class="hero">` + 6 nav buttons + 12 `hidden` toggles | `App.svelte` | One `VIEWS` array drives nav, hero and page switching with loops. |
| Theme script in 2 places | `App.svelte` `$effect` | One effect writes `data-theme` and `localStorage`. |
| 5 rows of filter buttons + 5 click-listener blocks | `Chips.svelte` | One component, `bind:value`. Colour comes from a `--c` variable, so 8 colour rules vanish. |
| 4 copies of search box markup | `Controls.svelte` | One component with `bind:value`. |
| `.tea-grid .mix-grid .store-grid .gear-grid` + media queries | `Grid.svelte` | One grid. `auto-fill` + `minmax` picks the column count, no breakpoints. |
| `.tag .mix-badge .additive-pill .gear-badge` | `Pill.svelte` | One pill with a `tone`. |
| `renderCatalog()` etc. (string templates) | `Catalog / Mixology / Store / Gear.svelte` | `{#each}` loops. `$derived` re-filters by itself. |
| `openTeaModal / openRecipeModal / openGearModal` | `Modal.svelte` | One modal with `{#if}` blocks, shared serving picker (`scale.js`). |
| `showResult / showIndepthResult` + 2 reason builders | `Quiz.svelte` + `lib/quiz.js` | Scoring is plain functions. The component only draws. |
| `escHtml()` used 20 times | nothing | Svelte escapes `{text}` automatically. |

## Svelte ideas, in the order you meet them
1. **Component**: a `.svelte` file used like a tag, `<Chips />`. It has `<script>`, markup, and a scoped `<style>`.
2. **`$state`**: a variable Svelte watches. Change it and only what uses it updates.
3. **`$derived`**: a value computed from other state (`shown` is the filtered list). No manual re-render.
4. **`$props`**: how a component receives inputs. **`$bindable`** + `bind:value` makes a two-way link.
5. **`{#each}` / `{#if}` / `{:else}`**: loops and conditions inside the markup.
6. **`class:on={x}`** and **`style:--c={y}`**: turn a class or CSS variable on from a value.
7. **Snippets** (`{#snippet card(t)}` and `{@render card(t)}`): reusable markup, and how a parent hands a layout piece to a child (`Grid`).
8. **`$effect`**: run code when something changes (theme saving, "quiz is running").
9. **Scoped CSS**: a rule in a component cannot leak out. Shared things (`.card`, `.btn`, tokens) live in `app.css`.

## Unit rules (applied everywhere)
- **`%`** for the main layout: pages, grids and the control panel are `92%` wide with a `max-width`.
- **`rem` + `clamp()`** for text, gaps and icons, set once as tokens in `app.css` (`--fs-s`, `--gap-m`, `--icon-l` ...). Sizes grow smoothly, so most phone overrides are gone.
- **`em`** inside one component: the root sets a single `font-size`, its direct children use `em`. Nothing puts an `em` font-size inside another `em` font-size, so nothing compounds.

## Small differences from the old site (on purpose)
- All pills share one size and shape. Free caffeine pills are green everywhere.
- Chips and buttons keep a 44px touch height on touch screens.
- The medical-disclaimer text now has readable colours in dark mode (it was dark text on a dark box).
- The "gear list could not load" message is gone: the data is imported, so it either builds or the build fails.
- Not ported: the old `?v=` cache numbers (the build adds file hashes instead).

## Checked
`vite build` passes. In Edge at desktop and phone size: tabs, search, tea/recipe/gear pop-ups, serving picker, in-depth quiz to a result, remedy page, dark mode, with no console errors.
