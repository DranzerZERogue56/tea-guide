<!-- FIND MY TEA QUIZ. OLD: index.html lines 117-153 + app.js lines 792-1133 (resetQuiz(), startQuiz(), renderQuestion(),
     showResult(), showIndepthResult(), two result templates with duplicated click wiring) + ~120 lines of CSS.

     SVELTE LESSONS
     - The quiz is a tiny state machine: mode (null -> 'basic'|'indepth'), step, picks, result.
       The page is whatever those four variables say. There is no "show this div, hide that div" code.
     - {#if result}...{:else if !mode}...{:else}...{/if} picks one of the three screens.
     - $effect runs code when its dependencies change. Here it tells the rest of the app "a quiz is running"
       (phones hide the hero), and the function it returns runs when this component is removed.
     - The scoring lives in lib/quiz.js as plain functions; this file only decides what to show. -->
<script>
  import Pill from './Pill.svelte';
  import { QUESTIONS, QUESTIONS_INDEPTH } from '../lib/content.js';
  import { CAF, cap } from '../lib/data.js';
  import { rank } from '../lib/quiz.js';
  import { ui, go, open } from '../lib/state.svelte.js';

  let mode = $state(null), step = $state(0), picks = $state({}), result = $state(null);

  const MODES = [
    { id: 'basic', icon: '🍵', title: 'Basic Quiz', qs: QUESTIONS, desc: 'Quick and simple — get a great tea match in under two minutes.' },
    { id: 'indepth', icon: '🔍', title: 'In-Depth Quiz', qs: QUESTIONS_INDEPTH, desc: 'Detailed and personalised — covers flavor notes, region, wellness, experience level, and more.' }
  ];
  const qs = $derived(mode === 'indepth' ? QUESTIONS_INDEPTH : QUESTIONS);
  const q = $derived(qs[step]);
  const last = $derived(step === qs.length - 1);

  $effect(() => { ui.quizRunning = !!mode && !result; return () => (ui.quizRunning = false); });

  const reset = () => { mode = null; step = 0; picks = {}; result = null; };
  const next = () => (last ? (result = rank(qs, picks, mode)) : step++);
  const show = id => { go('catalog'); open('tea', id); };

  // Time tags first, then up to two topic tags, never repeating a label that is already shown
  const tagsOf = t => {
    const seen = new Set();
    const fresh = list => list.filter(x => !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase()));
    return [...fresh(t.bestTimes).map(x => ['green', x]), ...fresh(t.tags).slice(0, 2).map(x => ['plain', x])];
  };
</script>

<div class="quiz">
  {#if result}
    {@const { winner, runners, reason } = result}
    <div class="panel result">
      <span class="big">{winner.emoji}</span>
      <div class="label">{mode === 'indepth' ? 'Based on your detailed profile, your ideal tea is' : 'Your ideal tea right now is'}</div>
      <h2>{winner.name}</h2>
      <p class="reason">{reason}</p>
      <div class="row">
        <Pill tone={CAF[winner.caffeine].tone}>{CAF[winner.caffeine].label}</Pill>
        {#each tagsOf(winner) as [tone, text]}<Pill {tone}>{cap(text)}</Pill>{/each}
      </div>
      <div class="row actions">
        <button class="btn" onclick={() => show(winner.id)}>View Full Details</button>
        <button class="btn ghost" onclick={reset}>Retake Quiz</button>
      </div>
      <div class="runners">
        <div class="label">{mode === 'indepth' ? 'Also closely matched' : 'You might also enjoy'}</div>
        {#each runners as t (t.id)}
          <button class="runner" onclick={() => show(t.id)}>
            <span class="r-emoji">{t.emoji}</span>
            <span><b>{t.name}</b><br /><small>{t.origin} · {CAF[t.caffeine].label}</small></span>
          </button>
        {/each}
      </div>
    </div>

  {:else if !mode}
    <h2 class="heading">Choose your quiz</h2>
    <div class="modes">
      {#each MODES as m (m.id)}
        <button class="panel mode" onclick={() => (mode = m.id)}>
          <span class="big">{m.icon}</span>
          <b>{m.title}</b>
          <span class="label count">{m.qs.length} questions</span>
          <span class="muted">{m.desc}</span>
        </button>
      {/each}
    </div>

  {:else}
    <div class="progress">
      <div class="bar"><div class="fill" style:width="{((step + 1) / qs.length) * 100}%"></div></div>
      <span class="muted">Question {step + 1} of {qs.length}</span>
    </div>
    <div class="panel">
      <h2 class="question">{q.question}</h2>
      <p class="hint muted">{q.hint}</p>
      <div class="options">
        {#each q.options as o, i}
          <button class="option" class:selected={picks[step] === i} onclick={() => (picks[step] = i)}>
            <span class="o-icon">{o.icon}</span>
            <span><b>{o.label}</b><br /><small>{o.sub}</small></span>
          </button>
        {/each}
      </div>
    </div>
    <div class="nav">
      <button class="btn ghost" disabled={step === 0} onclick={() => step--}>Back</button>
      <button class="btn" disabled={picks[step] === undefined} onclick={next}>{last ? 'Get My Tea' : 'Next'}</button>
    </div>
  {/if}
</div>

<style>
  .quiz { width: 92%; max-width: 43.75rem; margin: calc(var(--gap-l) * 2) auto; padding-bottom: calc(var(--gap-l) * 2); }
  .muted { color: var(--muted); }
  .heading { text-align: center; font-size: var(--fs-xl); color: var(--accent); margin-bottom: var(--gap-l); }

  /* .panel: the white rounded box used by every screen. Font-size set once, spacing in em. */
  .panel { font-size: var(--fs-m); padding: 2em; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow); }
  .big { font-size: var(--icon-l); line-height: 1.1; display: block; }
  h2 { color: var(--accent); line-height: 1.3; }

  .modes { display: grid; gap: var(--gap-l); grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }
  .mode { display: flex; flex-direction: column; align-items: center; text-align: center; gap: .3em; border-width: 2px; transition: var(--transition); }
  .mode b { font-size: 1.25em; color: var(--accent); }
  .count { color: var(--accent2); margin-bottom: .4em; }

  .progress { display: flex; align-items: center; gap: var(--gap-m); margin-bottom: var(--gap-l); font-size: var(--fs-s); font-weight: 600; white-space: nowrap; }
  .bar { flex: 1; height: .4rem; background: var(--border); border-radius: 999px; overflow: hidden; }
  .fill { height: 100%; background: linear-gradient(90deg, var(--accent2), var(--accent)); border-radius: 999px; transition: width .4s ease; }

  .question { font-size: 1.25em; margin-bottom: .4em; }
  .hint { font-size: .9em; margin-bottom: 1.4em; }
  .options { display: grid; gap: .75em; }
  .option { display: flex; align-items: center; gap: 1em; width: 100%; text-align: left; padding: .9em 1.1em;
            background: var(--bg); border: 2px solid var(--border); border-radius: 12px; transition: var(--transition); }
  .option small, .runner small { font-size: .85em; color: var(--muted); }
  .o-icon { font-size: 1.5em; flex-shrink: 0; }
  .selected { border-color: var(--accent); background: var(--sel-bg); }
  @media (hover: hover) {
    .option:not(.selected):hover { border-color: var(--accent2); background: var(--tip-bg); }
    .mode:hover { border-color: var(--accent); transform: translateY(-3px); }
  }

  .nav { display: flex; justify-content: space-between; margin-top: var(--gap-l); }

  .result { text-align: center; animation: fade .4s ease; }
  @keyframes fade { from { opacity: 0; transform: translateY(16px); } }
  .result h2 { font-size: 2em; margin: .2em 0 .4em; }
  .reason { max-width: 30em; margin: 0 auto 1.4em; line-height: 1.65; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; gap: .5em; margin-bottom: 1.4em; }
  .runners { margin-top: 1.4em; padding-top: 1.2em; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: .5em; }
  .runners .label { margin-bottom: .3em; }
  .runner { display: flex; align-items: center; gap: .75em; text-align: left; padding: .6em .9em; background: var(--tag-bg); border: 0; border-radius: 10px; font-size: .95em; }
  .runner b { color: var(--accent); }
  .r-emoji { font-size: 1.4em; }

  /* Phones: pin Back/Next above the tab bar and let the question use the whole screen */
  @media (max-width: 40em) {
    .panel { padding: 1.25em; }
    .actions { flex-direction: column; align-items: stretch; }
    .nav { position: fixed; left: 0; right: 0; bottom: calc(60px + env(safe-area-inset-bottom)); z-index: 90; gap: var(--gap-m); margin: 0;
           padding: .5rem 1rem; background: var(--nav-bg); backdrop-filter: blur(10px); border-top: 1px solid var(--border); }
    .nav .btn:last-child { flex: 1; }
    .quiz { padding-bottom: 8rem; }
  }
</style>
