<script>
  import { page } from '$app/stores';
  import Alert from '$lib/components/Alert.svelte';
  import { resolveLevelIndex, resolvePreviousLevelHref } from '$lib/domain/navigation.js';
  import { loadModule } from '$lib/services/modules.js';

  export let message = 'Nivel anterior';
  export let inTestMode = false;
  export let isSolved = undefined;

  const voidFunction = () => '';
  const path = $page.params.path;
  const pageid = $page.params.pageid;
  const subpage = $page.params.subpage;

  let levelIndex = null;
  let prevLevel = null;
</script>

<div class="w-full float-left" class:hidden={inTestMode == true || isSolved == false}>
  {#await loadModule(path)}
    <span class="loading loading-spinner loading-md m-5"></span>
  {:then module}
    {voidFunction((levelIndex = resolveLevelIndex(module.levels, pageid, subpage)))}

    {#if levelIndex > 1}
      {voidFunction((prevLevel = resolvePreviousLevelHref(module.levels, levelIndex, path)))}
      <a class="rounded btn btn-outline btn-primary w-full no-animation" href={prevLevel}
        >{message}</a
      >
    {/if}
  {:catch error}
    <Alert type="error" message={error} showAlert="true" />
  {/await}
</div>
