<script>
  import { page } from '$app/state';
  import Alert from '#lib/components/Alert.svelte';
  import { resolveLevelIndex, resolvePreviousLevelHref } from '#lib/domain/navigation.js';
  import { resolve } from '$app/paths';
  import { toRoutePath } from '#lib/services/paths.js';
  import { loadModule } from '#lib/services/modules.js';

  export let message = 'Nivel anterior';
  export let inTestMode = false;
  export let isSolved = undefined;

  const path = page.params.path;
  const pageid = page.params.pageid;
  const subpage = page.params.subpage;
</script>

<div class="w-full float-left" class:hidden={inTestMode == true || isSolved == false}>
  {#await loadModule(path)}
    <span class="loading loading-spinner loading-md m-5"></span>
  {:then module}
    {@const levelIndex = resolveLevelIndex(module.levels, pageid, subpage)}

    {#if levelIndex > 1}
      {@const prevLevel = resolvePreviousLevelHref(module.levels, levelIndex, path)}
      <a
        class="rounded btn btn-outline btn-primary w-full no-animation"
        href={resolve(toRoutePath(prevLevel, page.url))}
      >
        {message}
      </a>
    {/if}
  {:catch error}
    <Alert type="error" message={error} showAlert="true" />
  {/await}
</div>
