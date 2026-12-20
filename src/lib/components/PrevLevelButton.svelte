<script>
  import { page } from '$app/state';
  import Alert from '#lib/components/Alert.svelte';
  import { resolveLevelIndex, resolvePreviousLevelHref } from '#lib/domain/navigation.js';
  import { resolve } from '$app/paths';
  import { toRoutePath } from '#lib/services/paths.js';
  import { loadModule } from '#lib/services/modules.js';

  let { message = 'Nivel anterior', inTestMode = false, isSolved = undefined } = $props();

  const path = page.params.path;
  const pageid = page.params.pageid;
  const subpage = page.params.subpage;
</script>

{#snippet previousNavigation(levelIndex, prevLevel)}
  {#if levelIndex > 1}
    <a
      class="rounded-sm btn btn-outline btn-primary w-full no-animation"
      href={resolve(toRoutePath(prevLevel, page.url))}
    >
      {message}
    </a>
  {/if}
{/snippet}

<div class={['w-full float-left', (inTestMode == true || isSolved == false) && 'hidden']}>
  {#await loadModule(path)}
    <span class="loading loading-spinner loading-md m-5"></span>
  {:then module}
    {@render previousNavigation(
      resolveLevelIndex(module.levels, pageid, subpage),
      resolvePreviousLevelHref(
        module.levels,
        resolveLevelIndex(module.levels, pageid, subpage),
        path
      )
    )}
  {:catch error}
    <Alert type="error" message={error} showAlert="true" />
  {/await}
</div>
