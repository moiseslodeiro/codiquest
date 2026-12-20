<script>
  import Error from '$lib/components/Error.svelte';
  import BreadCrumbs from '$lib/components/BreadCrumbs.svelte';
  import { page } from '$app/stores';
  import { findLevelIndexBySlug } from '$lib/domain/navigation.js';
  import { loadModule, loadPageComponent } from '$lib/services/modules.js';

  export let tech = $page.params.path;
  export let levelParam = $page.params.pageid;
  export let subpage = $page.params.subpage;

  let levelIndex = null;

  const modulePromise = loadModule(tech).then((mod) => {
    if (!isNaN(levelParam)) {
      levelIndex = +levelParam;
    } else {
      levelIndex = findLevelIndexBySlug(mod.levels, levelParam + '/' + subpage);
    }

    return mod;
  });
</script>

{#await modulePromise}
  <span class="loading loading-spinner loading-md m-5"></span>
{:then module}
  {#if levelIndex === null || !module.levels[levelIndex]}
    <Error title="404" icon="storm" message="No son los androides que buscamos..." />
  {:else if module.levels[levelIndex].module}
    {#await loadPageComponent(tech, `${levelParam}/${subpage}`) then External}
      <BreadCrumbs {tech} title={module.levels[levelIndex].title} />
      <External.default {...module.levels[levelIndex]} />
    {:catch error}
      <Error title="Error cargando módulo externo" message={error.message} />
    {/await}
  {:else}
    {#await loadPageComponent(tech, `${levelParam}/${subpage}`) then SubPage}
      <BreadCrumbs {tech} title={module.levels[levelIndex].title} {subpage} } />
      <SubPage.default {...module.levels[levelIndex]} />
    {:catch error}
      <Error title="Subnivel no encontrado" message={error.message} />
    {/await}
  {/if}
{:catch error}
  <Error title="Error cargando módulo" message={error.message} />
{/await}
