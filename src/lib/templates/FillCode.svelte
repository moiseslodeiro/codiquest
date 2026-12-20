<script>
  import Gaps from '#lib/components/Gap.svelte';
  import Tab from '#lib/components/Tab.svelte';
  import IconList from '#lib/components/IconList.svelte';
  import { sanitize } from '#lib/services/sanitize.js';
  import PrevLevelButton from '#lib/components/PrevLevelButton.svelte';

  let {
    text = '',
    title = '',
    showLines = true,
    codeLang = 'js',
    shuffle = true,
    codeBlock = ``,
    inTestMode = false,
    order = -1,
    resources = [],
    fakeOptions = [],
    onMessage
  } = $props();
  let testMode = $derived(inTestMode === 'true' || inTestMode === true);
</script>

{#if testMode}
  <Gaps {showLines} {codeBlock} {shuffle} {codeLang} inTestMode={testMode} {order} {onMessage} />
{:else}
  {#if title || text}
    <details class="collapse collapse-arrow select-none" open>
      <summary class="collapse-title text-xl antialiased font-semibold pl-0">{title}</summary>
      <div class="collapse-content p-0">
        <p>
          {@html sanitize(text)}
        </p>
      </div>
    </details>
  {/if}

  {#if resources.length > 0}
    <div role="tablist" class="tabs tabs-bordered mt-3">
      <Tab checked="true" title="<>">
        <Gaps
          {showLines}
          {codeBlock}
          {shuffle}
          {codeLang}
          inTestMode={testMode}
          {order}
          {fakeOptions}
          {onMessage}
        />
      </Tab>
      <Tab title="Recursos" icon="list">
        <IconList list={resources} />
      </Tab>
    </div>
  {:else}
    <Gaps
      {showLines}
      {codeBlock}
      {shuffle}
      {codeLang}
      inTestMode={testMode}
      {order}
      {fakeOptions}
      {onMessage}
    />
  {/if}

  {#if !testMode}
    <div class="flex w-full my-3 overflow-x-hidden">
      <div class="grid h-20 flex-grow card rounded-box place-items-center">
        <PrevLevelButton message="Lección anterior" />
      </div>
      <div class="divider divider-horizontal"></div>
      <div class="grid h-20 flex-grow card rounded-box place-items-center"></div>
    </div>
  {/if}
{/if}
