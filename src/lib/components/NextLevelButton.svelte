<script>
  import { page } from '$app/state';
  import Alert from '#lib/components/Alert.svelte';
  import { resolveNextLevelHref } from '#lib/domain/navigation.js';
  import { resolve } from '$app/paths';
  import { toRoutePath } from '#lib/services/paths.js';
  import { loadModule } from '#lib/services/modules.js';

  export let message = 'Siguiente nivel';
  export let inTestMode = false;
  export let isSolved = undefined;

  const id = page.params.id || page.params.pageid;
  const subpage = page.params.subpage;
  const tech = page.params.path;
</script>

<div class="w-full float-right" class:hidden={inTestMode == true || isSolved == false}>
  {#await loadModule(tech)}
    <span class="loading loading-spinner loading-md m-5"></span>
  {:then module}
    {@const nextLevel = resolveNextLevelHref(module.levels, id, subpage)}
    {#if nextLevel === undefined || nextLevel === 0}
      <span class="rounded btn btn-neutral w-full no-animation">
        Esto es todo, ¡vuelve pronto para más!
      </span>
    {:else}
      <a
        class="rounded btn btn-primary w-full no-animation"
        href={resolve(toRoutePath(nextLevel, page.url))}
      >
        {message}
      </a>
    {/if}
  {:catch error}
    <Alert type="error" message={error} showAlert="true" />
  {/await}
</div>
