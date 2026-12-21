<script>
  import { untrack } from 'svelte';
  import { sanitize } from '#lib/services/sanitize.js';

  import NextLevelButton from '#lib/components/NextLevelButton.svelte';
  import Alert from '#lib/components/Alert.svelte';

  import '#lib/third/prism/prism.css';
  import '#lib/third/prism/prism.js';

  let {
    showLines = true,
    codeLang = 'hcl',
    isSolved = false,
    inTestMode = false,
    shuffle = true,
    codeBlock = ``,
    order = -1,
    fakeOptions = [],
    onMessage
  } = $props();
  let testMode = $derived(inTestMode === 'true' || inTestMode === true);

  let isFailed = $state(false);
  let buttonsLocked = $state(false);
  let gapValues = $state({});

  const nullishLang = { comment: /^$/ };
  const reCode = /(\$.*?\$)/g;
  const reButton = /\$(.*?)\$/g;
  const gaps = [];
  let buttonsGaps = $state([]);

  let showButtons = $state([]);
  let answers = $state([]);
  let buttonArray = $state([]);
  let gapSize = $state(0);

  untrack(() => {
    buttonsGaps = codeBlock.match(reCode);

    try {
      const normalizedFakeOptions = fakeOptions.map(
        (value) => (value.startsWith('$') ? '' : '$') + value + (value.endsWith('$') ? '' : '$')
      );

      showButtons =
        shuffle === true
          ? [...buttonsGaps, ...normalizedFakeOptions].sort(() => 0.5 - Math.random())
          : [...buttonsGaps, ...normalizedFakeOptions];
    } catch (e) {
      showButtons = [];
      buttonsGaps = [];
    }
  });

  const prismBlock = untrack(() => {
    try {
      return Prism.highlight(codeBlock, Prism.languages[codeLang], codeLang);
    } catch (e) {
      console.warn(`Warning! "${codeLang}" is not valid Prism language for Codi :(`);
      return Prism.highlight(codeBlock, nullishLang, '');
    }
  });

  let inputOrder = 0;
  for (const line of prismBlock.split('\n')) {
    if (line.match(reCode)) {
      const lineParts = line.split(reCode);
      gaps.push(
        lineParts.map((match) =>
          match.startsWith('$') && match.endsWith('$')
            ? { element: match, type: 'input', value: inputOrder++ }
            : { element: match }
        )
      );
    } else {
      gaps.push([line]);
    }
  }

  function handleClick(value, buttonIndex) {
    if (answers.length >= buttonsGaps.length) return;

    const orderIndex = gapSize;
    answers = [...answers, value];
    buttonArray = [...buttonArray, buttonIndex];
    gapValues = { ...gapValues, [orderIndex]: value.replace(reButton, '$1') };
    gapSize += 1;
  }

  function checkSolution() {
    isSolved = answers.toString() === buttonsGaps.toString();

    if (isSolved) {
      if (!testMode) {
        buttonsLocked = true;
        isFailed = false;
      } else {
        onMessage?.({
          isSolved,
          order
        });
      }
    } else {
      isFailed = true;
    }
  }

  function undo() {
    if (gapSize === 0) return;
    const lastOrder = gapSize - 1;
    const nextValues = { ...gapValues };
    delete nextValues[lastOrder];
    gapValues = nextValues;
    buttonArray = buttonArray.slice(0, -1);
    answers = answers.slice(0, -1);
    gapSize = lastOrder;
  }

  function reset() {
    gapValues = {};
    answers = [];
    buttonArray = [];
    gapSize = 0;
  }

  function preserveWhitespace(html) {
    return sanitize(`<span>${html}</span>`);
  }

  $effect(() => {
    if (testMode && answers.length == buttonsGaps.length) {
      checkSolution();
    }
  });
</script>

<div translate="no" class="mockup-code overflow-x-auto">
  {#each gaps as line, lineNumber (lineNumber)}
    <pre
      class="md:text-sm"
      data-prefix={showLines ? lineNumber + 1 : ''}>{#if line.length == 1}{@html preserveWhitespace(
          line[0]
        )}{:else}{#each line as gapLine, gapLineIndex (gapLineIndex)}{#if gapLine.type}<span
              class="input gap-input rounded-sm">{gapValues[gapLine.value] || ''}</span
            >{:else}{@html preserveWhitespace(gapLine.element)}{/if}{/each}{/if}</pre>
  {:else}
    <span class="loading loading-spinner loading-md m-5"></span>
  {/each}
</div>

<Alert
  type="warning"
  message="Parece que la respuesta no es correcta, ¡vuelve a intentarlo!"
  visible={isFailed}
/>

<div class="flow-root mt-2 overflow-x-hidden">
  <div class="float-left flex-wrap flex gap-2 sm:w-full sm:w-auto md:w-2/3">
    {#each showButtons as button, index (index)}
      <button
        class="btn no-animation w-1/4"
        disabled={buttonsLocked || buttonArray.includes(index)}
        onclick={() => handleClick(button, index)}
      >
        {button.replace(reButton, '$1')}
      </button>
    {/each}
  </div>
  <div class="float-right flex w-full sm:w-auto md:w-1/3 gap-2 mt-2 sm:mt-auto overflow-hidden">
    <button
      class={[
        'btn btn-primary w-fit flex-auto',
        answers.length <= buttonsGaps.length - 1 || isSolved ? 'btn-disabled' : '',
        testMode === true || isSolved ? 'hidden' : ''
      ]}
      onclick={checkSolution}
    >
      Comprobar
    </button>

    <button
      class={[
        'btn btn-accent no-animation w-fit flex-auto',
        answers.length == 0 || gapSize == 0 ? 'btn-disabled' : '',
        isSolved && !testMode ? 'hidden' : ''
      ]}
      onclick={undo}
    >
      Back
    </button>
    <button
      class={[
        'btn btn-secondary no-animation w-fit flex-auto',
        answers.length == 0 || gapSize == 0 ? 'btn-disabled' : '',
        isSolved && !testMode ? 'hidden' : ''
      ]}
      onclick={reset}
    >
      Reset
    </button>

    <div class={['overflow-x-hidden', isSolved ? 'w-full' : '']}>
      <NextLevelButton {isSolved} inTestMode={testMode} />
    </div>
  </div>
</div>

<style>
  .mockup-code {
    background-color: #1b1825;
  }

  .mockup-code:before {
    opacity: 1;
    box-shadow:
      1.4em 0 #fc5e56,
      2.8em 0 #ffbd30,
      4.2em 0 #26ca3f;
    height: 1;
    margin-bottom: 1;
  }

  .gap-input {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    min-width: 3rem;
    height: 1.35em;
    padding: 0 0.35rem;
    margin: 0 0.1rem;
    border: 0;
    box-shadow: none;
    border-radius: 0.2rem;
    background-color: rgba(255, 255, 255, 0.75);
    color: black;
    font-size: inherit;
    line-height: 1;
    vertical-align: baseline;
    white-space: nowrap;
  }
</style>
