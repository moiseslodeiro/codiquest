<script>
  import { base } from '$lib/services/paths.js';
  import BreadCrumbs from '$lib/components/BreadCrumbs.svelte';
  import Card from '$lib/components/Card.svelte';
  import Error from '$lib/components/Error.svelte';

  // Partials
  import MainMessage from '$lib/partials/MainMessage.svelte';
  import { listModuleNames, loadModule } from '$lib/services/modules.js';

  const availableModules = listModuleNames();
</script>

<BreadCrumbs title="Inicio" linksTo="{base}/" />
<div class="container md:mx-auto py-2">
  <MainMessage />
</div>

<hr class="my-5" />
<div class="container md:mx-auto py-2">
  <div class="flex flex-wrap mt-auto">
    {#each availableModules as modulePath}
      {#await loadModule(modulePath)}
        <span class="loading loading-spinner loading-md m-5" style="display: none;"></span>
      {:then module}
        {#if module.moduleInfo.public}
          <Card
            title={module.moduleInfo.title}
            color="decoration-amber-500"
            isNew={module.moduleInfo.isNew}
            linksTo={module.moduleInfo.linksTo || modulePath}
            image={module.moduleInfo.image}
            tags={module.moduleInfo.tags}
          >
            {module.moduleInfo.shortDescription}
          </Card>
        {/if}
      {:catch error}
        <Error icon="codi/bsod" title="Módulo no encontrado" message="500: {error}" type="error" />
      {/await}
    {/each}
  </div>
</div>
