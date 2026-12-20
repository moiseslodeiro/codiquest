<script>
  import { page } from '$app/state';
  import Alert from '#lib/components/Alert.svelte';
  import { resolveNextLevelHref } from '#lib/domain/navigation.js';
  import { resolve } from '$app/paths';
  import { toRoutePath } from '#lib/services/paths.js';
  import { loadModule } from '#lib/services/modules.js';

  let { message = 'Siguiente nivel', inTestMode = false, isSolved = undefined } = $props();

  const id = page.params.id || page.params.pageid;
  const subpage = page.params.subpage;
  const tech = page.params.path;
</script>

{#snippet nextNavigation(nextLevel)}
  {#if nextLevel === undefined || nextLevel === 0}
    <span class="rounded-sm btn btn-neutral w-full no-animation">
      Esto es todo, ¡vuelve pronto para más!
    </span>
  {:else}
    <a
      class="rounded-sm btn btn-primary w-full no-animation"
      href={resolve(toRoutePath(nextLevel, page.url))}
    >
      {message}
    </a>
  {/if}
{/snippet}

<div class={['w-full float-right', (inTestMode == true || isSolved == false) && 'hidden']}>
  {#await loadModule(tech)}
    <span class="loading loading-spinner loading-md m-5"></span>
  {:then module}
    {@render nextNavigation(resolveNextLevelHref(module.levels, id, subpage))}
  {:catch error}
    <Alert type="error" message={error} showAlert="true" />
  {/await}
</div>
