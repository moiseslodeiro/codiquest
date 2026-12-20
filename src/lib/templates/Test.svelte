<script>
  import { onDestroy, onMount } from 'svelte';
  import { page } from '$app/state';
  import { countCorrectAnswers, tickCountdown } from '#lib/domain/quiz.js';

  let { questions = [] } = $props();

  let correctAnswers = $state(0);
  let answers = $state([]);
  let checkAnswers = $state([]);

  let hoursLeft = $state(0);
  let minutesLeft = $state(0);
  let secondsLeft = $state(0);

  const paramHours = page.url.searchParams.get('h');
  const paramMinutes = page.url.searchParams.get('m');
  let timeHidden = $state(false);
  let root = $state();

  function handleMessage(payload) {
    answers[payload.order] = payload.isSolved;
  }

  let timer;
  function countdownTimer() {
    timer = setInterval(() => {
      const next = tickCountdown({
        hours: hoursLeft,
        minutes: minutesLeft,
        seconds: secondsLeft
      });
      hoursLeft = next.hours;
      minutesLeft = next.minutes;
      secondsLeft = next.seconds;

      if (next.expired) {
        if (paramHours > 0 || paramMinutes > 0) {
          blockButtons();
          checkSolution();
        }

        clearInterval(timer);
        return;
      }
    }, 1000);
  }

  let showCorrectAnswers = $state(false);
  function checkSolution() {
    correctAnswers = countCorrectAnswers(answers);
    checkAnswers = [...answers];
    clearInterval(timer);
    blockButtons();
    showCorrectAnswers = true;
  }

  function blockButtons() {
    if (!root) return;
    root.querySelectorAll('.btn, .radio, .checkbox').forEach((control) => {
      control.disabled = true;
    });
  }

  onMount(async () => {
    answers = new Array(questions.length);

    hoursLeft = parseInt(paramHours == null ? 0 : paramHours);
    minutesLeft = parseInt(paramMinutes == null ? 0 : paramMinutes);

    if (hoursLeft === 0 && minutesLeft === 0 && secondsLeft === 0) timeHidden = true;

    countdownTimer();
  });

  onDestroy(() => {
    clearInterval(timer);
  });
</script>

{#snippet questionItem(Component, question, id)}
  <div class="divider divider-start">
    <div class="badge badge-secondary badge-outline tooltip" data-tip="Id real: {question.realId}">
      #{id + 1}
    </div>
  </div>

  <Component
    {...question.content}
    order={id}
    onMessage={handleMessage}
    inTestMode="true"
    {showCorrectAnswers}
    questionNumber={id}
    isCorrect={checkAnswers[id]}
  />
{/snippet}

<div class="contents" bind:this={root}>
  <div class="stats shadow-sm flex flex-row">
    <div class="stat">
      <div class="stat-title">Resultado</div>
      <div class="stat-value">{correctAnswers}/{questions.length}</div>
    </div>

    <div class={['stat', timeHidden ? 'hidden' : '']}>
      <div class="stat-title">Tiempo restante</div>
      <div class="stat-value">
        {hoursLeft.toString().padStart(2, 0)}:{minutesLeft.toString().padStart(2, 0)}:{secondsLeft
          .toString()
          .padStart(2, 0)}
      </div>
    </div>
  </div>

  {#each questions as question, id (id)}
    {@render questionItem(question.type, question, id)}
  {/each}

  <hr class="my-4" />
  <button
    class="btn btn-lg btn-primary btn-block"
    onclick={() => {
      blockButtons();
      checkSolution();
    }}
  >
    Comprobar resultado
  </button>
</div>
