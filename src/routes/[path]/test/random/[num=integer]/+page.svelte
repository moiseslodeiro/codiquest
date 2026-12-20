<script>
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import { onMount } from 'svelte';

  import BreadCrumbs from '#lib/components/BreadCrumbs.svelte';
  import QuestionTest from '#lib/templates/Test.svelte';
  import { loadModule } from '#lib/services/modules.js';
  import { pickRandomQuestions, withRealIds } from '#lib/domain/quiz.js';

  const num = page.params.num;
  const tech = page.params.path;

  let finalQuestions = $state([]);
  let finalQuestionsIds = $state([]);
  onMount(async () => {
    const questions = await loadModule(tech);
    const questionsWithIds = withRealIds(questions.questions ?? []);

    finalQuestions = pickRandomQuestions(questionsWithIds, num);
    finalQuestionsIds = finalQuestions.map((o) => o.realId);
  });
</script>

<BreadCrumbs {tech} title="Test aleatorio de {num} {num > 1 ? 'preguntas' : 'pregunta'}" />

{#await loadModule(tech)}
  <span class="loading loading-spinner loading-md m-5"></span>
{:then _module}
  <QuestionTest questions={finalQuestions} />
  <a
    class="btn btn-lg btn-accent btn-block"
    href={resolve(`/${tech}/test/${finalQuestionsIds.join(',')}`)}
  >
    Repite el mismo cuestionario
  </a>
{:catch error}
  {error}
{/await}
