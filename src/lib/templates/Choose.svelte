<script>
  import Tab from '#lib/components/Tab.svelte';
  import IconList from '#lib/components/IconList.svelte';
  import ChooseOption from '#lib/components/ChooseOption.svelte';
  import Alert from '#lib/components/Alert.svelte';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { sanitize } from '#lib/services/sanitize.js';
  import CheckButton from '#lib/components/CheckButton.svelte';
  import NextLevelButton from '#lib/components/NextLevelButton.svelte';
  import PrevLevelButton from '#lib/components/PrevLevelButton.svelte';
  import {
    applyAnswerSelection,
    countCheckedAnswers,
    isChooseAnswerSolved,
    prepareChooseAnswers
  } from '#lib/domain/quiz.js';

  let {
    resources = [],
    text = '',
    answers = [],
    checkboxes = true,
    shuffle = false,
    inTestMode = false,
    showCorrectAnswers = false,
    questionNumber = 0,
    isCorrect,
    order = -1,
    onMessage
  } = $props();

  let isFailed = $state(false);
  let isSolved = $state(false);
  let questionType = $state('radio');
  let correctAnswersNumber = $state(-1);
  let responsesNumber = $state(-1);
  let enableCheckButton = $state(false);
  let root = $state();

  $effect(() => {
    if (correctAnswersNumber === responsesNumber && correctAnswersNumber != -1) {
      enableCheckButton = true;

      if (inTestMode) {
        onMessage?.({
          isSolved,
          order
        });
      }
    }
  });

  function checkSolution() {
    isSolved = isChooseAnswerSolved(answers);

    if (isSolved) {
      if (!inTestMode) {
        blockButtons();
        isFailed = false;
      }
    } else {
      if (!inTestMode) {
        isFailed = true;
      }
    }
  }

  //--[ Handlers ]-------------------------------------------------
  function handleButtonEvent(payload, id) {
    answers = applyAnswerSelection(answers, questionType, id, payload.isFocused);

    if (inTestMode) checkSolution();
    responsesNumber = countCheckedAnswers(answers);
  }

  //--[ UI Functions ]---------------------------------------------
  function blockButtons() {
    if (!root) return;
    root.querySelectorAll('.button, .radio, .checkbox').forEach((control) => {
      control.disabled = true;
    });
  }

  onMount(async () => {
    inTestMode = inTestMode === 'true';

    showCorrectAnswers = false;

    const prepared = prepareChooseAnswers(answers, shuffle);
    answers = prepared.answers;
    correctAnswersNumber = prepared.correctAnswersNumber;
    questionType = prepared.questionType;
  });
</script>

<div class="contents" bind:this={root}>
  {#if inTestMode}
    <p
      class={[
        'font-normal mb-3 p-3 rounded',
        isCorrect === true ? 'bg-green-300' : '',
        isCorrect === false || (showCorrectAnswers && isCorrect == undefined) ? 'bg-red-300' : ''
      ]}
    >
      {@html sanitize(text)}
    </p>

    <div class="form-control">
      {#each answers as answer, answerIndex (answerIndex)}
        <div
          class={[
            'mb-1 border-green-300 rounded',
            page.url.searchParams.get('ac') == 'true' &&
            showCorrectAnswers &&
            answer.correct === true
              ? 'border-2'
              : ''
          ]}
        >
          <ChooseOption
            {questionType}
            text={answer.text}
            order={answer.order}
            id={questionNumber}
            onMessage={(payload) => handleButtonEvent(payload, answer.order)}
          />
        </div>
      {/each}
    </div>
  {:else}
    <div role="tablist" class="tabs tabs-bordered mt-3 overflow-x-hidden">
      <Tab checked="true" title="Pregunta">
        <p
          class={[
            'font-medium',
            isCorrect === false || (showCorrectAnswers && isCorrect == undefined)
              ? 'bg-red-100'
              : ''
          ]}
        >
          {@html sanitize(text)}
        </p>
        <hr class="my-3" />

        <div class="form-control">
          {#each answers as button, buttonIndex (buttonIndex)}
            <ChooseOption
              {questionType}
              isCheckBox={checkboxes}
              text={button.text}
              order={button.order}
              id={questionNumber}
              onMessage={(payload) => handleButtonEvent(payload, button.order)}
            />
          {/each}
        </div>

        <Alert
          type="warning"
          message="Parece que la respuesta no es correcta, ¡vuelve a intentarlo!"
          visible={isFailed}
        />
        <hr class="my-3" />
        <div class="column field has-addons px-0 overflow-x-hidden">
          <CheckButton {enableCheckButton} {isSolved} onCheckSolution={checkSolution} />
          <NextLevelButton {isSolved} />
        </div>

        {#if !inTestMode}
          <div class="flex w-full my-3 overflow-x-hidden">
            <div class="grid h-20 flex-grow card rounded-box place-items-center">
              <PrevLevelButton message="Lección anterior" />
            </div>
            <div class="divider divider-horizontal"></div>
            <div class="grid h-20 flex-grow card rounded-box place-items-center"></div>
          </div>
        {/if}
      </Tab>
      {#if resources.length > 0}
        <Tab title="Recursos" icon="list">
          <IconList list={resources} />
        </Tab>
      {/if}
    </div>
  {/if}
</div>
