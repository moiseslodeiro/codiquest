<script>
  import Error from '#lib/components/Error.svelte';
  import Alert from '#lib/components/Alert.svelte';
  import BreadCrumbs from '#lib/components/BreadCrumbs.svelte';
  import NextLevelButton from '#lib/components/NextLevelButton.svelte';
  import { page } from '$app/state';
  import { findLevelIndexBySlug } from '#lib/domain/navigation.js';
  import { hasPageComponent, loadModule, loadPageComponent } from '#lib/services/modules.js';

  const tech = page.params.path;
  const levelParam = page.params.pageid;

  async function loadModuleAndData() {
    let module = null;
    let levelIndex = null;
    let componentToRender = null;
    let title = null;

    const directPath = `${tech}/${levelParam}`;
    try {
      if (hasPageComponent(tech, levelParam)) {
        componentToRender = (await loadPageComponent(tech, levelParam)).default;
        const mainModule = await loadModule(tech);

        title = mainModule.levels.find((e) => e.page === levelParam)['title'] || levelParam;
        return { module: null, levelIndex: null, componentToRender, title };
      }
    } catch (e) {
      console.warn(`No se pudo cargar el componente directamente: ${directPath}`);
    }

    const mainModule = await loadModule(tech);
    module = mainModule;

    if (!isNaN(levelParam)) {
      levelIndex = +levelParam;
    } else {
      levelIndex = findLevelIndexBySlug(module.levels, levelParam);
    }

    if (levelIndex !== -1 && module.levels[levelIndex]) {
      const levelData = module.levels[levelIndex];

      if (levelData.module) {
        componentToRender = (await loadPageComponent(levelData.module, levelParam)).default;
      } else if (levelData.page) {
        componentToRender = (await loadPageComponent(tech, levelData.page)).default;
      } else if (levelData.html) {
        // Rendered from levelData.html in the template
      } else if (levelData.question != null) {
        // Rendered from module.questions in the template
      }
      title = levelData.title;
    } else {
      throw new Error(`Nivel "${levelParam}" no encontrado en el módulo "${tech}".`);
    }

    return { module, levelIndex, componentToRender, title };
  }

  const modulePromise = loadModuleAndData();
</script>

{#snippet questionComponent(Component, content)}
  <Component {...content} inTestMode="false" showCorrectAnswers="true" />
{/snippet}

{#await modulePromise}
  <span class="loading loading-spinner loading-md m-5"></span>
{:then data}
  <h1 class="sr-only">{data.title || tech}</h1>
  {#if data.componentToRender}
    <BreadCrumbs {tech} title={data.title} />
    <data.componentToRender {...data.module?.levels?.[data.levelIndex]} />
  {:else if data.module?.levels?.[data.levelIndex]?.html}
    <BreadCrumbs {tech} title={data.title} />
    {@html data.module.levels[data.levelIndex].html}
    <NextLevelButton isSolved="true" />
  {:else if data.module?.levels?.[data.levelIndex]?.question != null}
    <BreadCrumbs {tech} title={data.title} />
    {#if data.module.questions.length > data.module.levels[data.levelIndex].question}
      {@render questionComponent(
        data.module.questions[data.module.levels[data.levelIndex].question].type,
        data.module.questions[data.module.levels[data.levelIndex].question].content
      )}
    {:else}
      <Alert
        type="error"
        message="El array de preguntas no tiene un elemento {data.module.levels[data.levelIndex]
          .question}"
      />
    {/if}
  {:else}
    <Error
      title="Contenido vacío"
      message="El índice {data.levelIndex} no tiene una página, html o pregunta definida."
    />
    <NextLevelButton isSolved="true" />
  {/if}
{:catch error}
  <Error icon="codi/glitch" title="Error cargando módulo" message={error.message} />
  <Alert
    type="info"
    message="Tip: ¿Has comprobado que exista la página a cargar en el levels y en la carpeta?"
  />
{/await}
