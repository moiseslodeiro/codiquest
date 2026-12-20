<script>
  import { onMount } from 'svelte';
  import { base } from '#lib/services/paths.js';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  const tech = page.params.path;
  import BreadCrumbs from '#lib/components/BreadCrumbs.svelte';
  import Tab from '#lib/components/Tab.svelte';
  import { loadModule } from '#lib/services/modules.js';
  import { formatQuestionPreview, toggleQuestionSelection } from '#lib/domain/quiz.js';

  let questionsNumber = $state(0);
  let selectedMinutes = $state(0);
  let selectedHours = $state(0);
  let autoCorrect = $state(true);
  let selectedQuestions = $state([]);
  let selectedQuestionsAsText = $state('');

  let selectedNumber = $derived(questionsNumber >= 10 ? 10 : questionsNumber);

  const paramsObj = $derived({ m: selectedMinutes, h: selectedHours, ac: autoCorrect });
  const urlParams = $derived(new URLSearchParams(paramsObj).toString());

  onMount(async () => {
    const _tech = await loadModule(tech);
    questionsNumber = _tech.questions?.length ?? 0;
  });

  function toggleSelectedQuestion(id) {
    selectedQuestions = toggleQuestionSelection(selectedQuestions, id);
    selectedQuestionsAsText = selectedQuestions.join(',');
  }
</script>

<BreadCrumbs {tech} title="Cuestionarios" linksTo={`/${tech}/test`} />

{#await loadModule(tech)}
  <span class="loading loading-spinner loading-md m-5"></span>
{:then module}
  <h1 class="font-bold text-lg">Cuestionarios módulo <span class="text-primary">{tech}</span></h1>

  <article class="mt-2">
    El módulo {tech} dispone de {questionsNumber} preguntas. Puedes personalizar el cuestionario (y compartirlo
    mediante la url generada) haciendo clic en
    <span class="underline decoration-2 decoration-blue-500 underline-offset-4">Personalizar</span>
    o bien crear uno
    <span class="underline decoration-2 decoration-pink-500 underline-offset-4">Aleatorio</span>.
  </article>

  <div role="tablist" class="tabs tabs-border mt-3">
    <Tab checked="true" title="Personalizar">
      <p>
        Selecciona, al menos, una pregunta para empezar el test. Puedes configurar el tiempo del
        examen y otros parámetros haciendo clic en el botón de configuración.
      </p>

      <div class="flex justify-end gap-2">
        <div>
          <a
            href={resolve(`/${tech}/test/${selectedQuestionsAsText}?${urlParams}`)}
            class={['btn btn-primary', selectedQuestionsAsText.length == 0 ? 'btn-disabled' : '']}
          >
            Empezar
          </a>
        </div>
        <div>
          <label for="my-modal" class="btn">
            <img src="{base}/icons/gear.svg" class="h-6 w-6" alt="Botón de configuración" />
          </label>
        </div>
      </div>
      <!-- Put this part before </body> tag -->
      <input type="checkbox" id="my-modal" class="modal-toggle" />
      <div class="modal modal-bottom sm:modal-middle">
        <div class="modal-box">
          <h3 class="font-bold text-lg">Opciones</h3>

          <fieldset class="fieldset w-full py-4">
            <label class="label" for="config-hours">Horas (opcional)</label>
            <input
              id="config-hours"
              class="input join-item w-full max-w-xs input-accent border-stone-400"
              bind:value={selectedHours}
              type="number"
              max="24"
              min="0"
              placeholder="Horas"
            />
          </fieldset>
          <fieldset class="fieldset w-full">
            <label class="label" for="config-minutes">Minutos (opcional)</label>
            <input
              id="config-minutes"
              class="input join-item w-full max-w-xs input-accent border-stone-400"
              bind:value={selectedMinutes}
              type="number"
              max="59"
              min="0"
              placeholder="Minutos"
            />
          </fieldset>
          <fieldset class="fieldset w-80 mt-4">
            <label class="label cursor-pointer" for="config-auto-correct">
              <span>Mostrar respuestas correctas al comprobar resultado</span>
              <input
                id="config-auto-correct"
                type="checkbox"
                class="toggle toggle-md toggle-primary"
                onclick={() => {
                  autoCorrect = !autoCorrect;
                }}
                checked
              />
            </label>
          </fieldset>

          <div class="modal-action">
            <label for="my-modal" class="btn btn-primary">Aceptar</label>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Enunciado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {#each module.questions ?? [] as question, id (id)}
              <tr>
                <td class="badge badge-secondary badge-outline mt-4">#{id + 1}</td>
                <td><p class="select-none">{formatQuestionPreview(question.content.text)}</p></td>
                <td>
                  <input
                    type="checkbox"
                    onclick={() => {
                      toggleSelectedQuestion(id);
                    }}
                    class="checkbox checkbox-primary"
                  />
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </Tab>

    <!---------------------------------------------->

    <Tab title="Aleatorio">
      Selecciona el número de preguntas que deseas en tu cuestionario y, a continuación, haz clic en
      el botón para empezar.

      <div class="flex flex-col bg-base-200 p-5 mt-5 rounded-lg">
        <fieldset class="fieldset w-80">
          <label class="label" for="random-question-count">
            <span>Número de preguntas</span>
            <span>&nbsp;(de 1 a {questionsNumber})</span>
          </label>
          <input
            id="random-question-count"
            type="number"
            placeholder="Número de preguntas"
            min="1"
            bind:value={selectedNumber}
            max={questionsNumber}
            class="input border-stone-400 input-accent w-full max-w-xs"
          />
        </fieldset>
        <fieldset class="fieldset w-80">
          <label class="label" for="random-hours">Horas (opcional)</label>
          <input
            id="random-hours"
            class="input join-item w-full max-w-xs input-accent border-stone-400"
            bind:value={selectedHours}
            type="number"
            max="24"
            min="0"
            placeholder="Horas"
          />
        </fieldset>
        <fieldset class="fieldset w-80">
          <label class="label" for="random-minutes">Minutos (opcional)</label>
          <input
            id="random-minutes"
            class="input join-item w-full max-w-xs input-accent border-stone-400"
            bind:value={selectedMinutes}
            type="number"
            max="59"
            min="0"
            placeholder="Minutos"
          />
        </fieldset>
        <fieldset class="fieldset w-80 mt-4">
          <label class="label cursor-pointer" for="random-auto-correct">
            <span>Mostrar respuestas correctas al comprobar resultado</span>
            <input
              id="random-auto-correct"
              type="checkbox"
              class="toggle toggle-md toggle-primary"
              onclick={() => {
                autoCorrect = !autoCorrect;
              }}
              checked
            />
          </label>
        </fieldset>
        <div class="w-80 mt-5">
          <a
            href={resolve(`/${tech}/test/random/${selectedNumber}?${urlParams}`)}
            class="btn btn-primary"
          >
            Empezar
          </a>
        </div>
      </div>
    </Tab>
  </div>
{:catch error}
  {error}
{/await}
