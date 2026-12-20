<script>
  import { onDestroy, onMount } from 'svelte';
  import { page } from '$app/state';
  import { countCorrectAnswers, tickCountdown } from '#lib/domain/quiz.js';

  export let questions = [];

  let correctAnswers = 0;
  let answers = [];
  let checkAnswers = [];

  let hoursLeft = 0;
  let minutesLeft = 0;
  let secondsLeft = 0;

  const paramHours = page.url.searchParams.get('h');
  const paramMinutes = page.url.searchParams.get('m');
  let timeHidden = false;
  let root;

  function handleMessage(e) {
    answers[e.detail.order] = e.detail.isSolved;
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

  let showCorrectAnswers = false;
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

<div class="contents" bind:this={root}>
  <div class="stats shadow flex flex-row">
    <div class="stat">
      <div class="stat-title">Resultado</div>
      <div class="stat-value">{correctAnswers}/{questions.length}</div>
    </div>

    <div class="stat" class:hidden={timeHidden}>
      <div class="stat-title">Tiempo restante</div>
      <div class="stat-value">
        {hoursLeft.toString().padStart(2, 0)}:{minutesLeft.toString().padStart(2, 0)}:{secondsLeft
          .toString()
          .padStart(2, 0)}
      </div>
    </div>
  </div>

  {#each questions as question, id (id)}
    {@const content = { ...question.content, order: id }}
    <div class="divider divider-start">
      <div
        class="badge badge-secondary badge-outline tooltip"
        data-tip="Id real: {question.realId}"
      >
        #{id + 1}
      </div>
    </div>

    <svelte:component
      this={question.type}
      {...content}
      on:message={handleMessage}
      inTestMode="true"
      {showCorrectAnswers}
      questionNumber={id}
      bind:isCorrect={checkAnswers[id]}
    />
  {/each}

  <hr class="my-4" />
  <button
    class="btn btn-lg btn-primary btn-block"
    on:click={() => {
      blockButtons();
      checkSolution();
    }}
  >
    Comprobar resultado
  </button>
</div>
