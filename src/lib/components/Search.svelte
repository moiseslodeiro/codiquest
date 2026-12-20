<script>
  import { resolve } from '$app/paths';
  import { onMount, onDestroy, tick } from 'svelte';
  import { goto } from '$app/navigation';
  import { searchModules } from '#lib/domain/search.js';
  import { loadSearchIndex } from '#lib/services/modules.js';

  let searchTerm = $state('');
  let allModulesData = $state([]);
  let dropdownOpen = $derived(!!(searchTerm.trim() && !isMobile));
  let selectedIndex = $state(0);
  let modulesPromise = null;

  let inputEl = $state();
  let desktopInputEl = $state();
  let isMobile = $state(false);
  let dialogEl = $state();

  let filteredModules = $derived(
    searchTerm.trim() ? searchModules(allModulesData, searchTerm) : []
  );

  function detectMobile() {
    isMobile = window.matchMedia('(max-width: 767px)').matches;
  }

  onMount(() => {
    detectMobile();
    window.addEventListener('resize', detectMobile);
    window.addEventListener('keydown', handleKeydown);
  });
  onDestroy(() => {
    window.removeEventListener('resize', detectMobile);
    window.removeEventListener('keydown', handleKeydown);
  });

  function ensureModulesLoaded() {
    if (!modulesPromise) {
      modulesPromise = loadSearchIndex()
        .then((items) => {
          allModulesData = items;
        })
        .catch((error) => {
          console.error('Error al cargar los módulos:', error);
        });
    }
    return modulesPromise;
  }

  function selectedResult() {
    if (filteredModules.length === 0) return null;
    return (
      filteredModules[Math.min(selectedIndex, filteredModules.length - 1)] || filteredModules[0]
    );
  }

  async function openSearchModal() {
    if (dialogEl) {
      dialogEl.showModal();
      await tick();
      inputEl?.focus();
    }
  }

  function closeSearchModal() {
    if (dialogEl) {
      dialogEl.close();
    }
    searchTerm = '';
    selectedIndex = 0;
  }

  function handleBackdropClick(event) {
    if (event.target === dialogEl) {
      closeSearchModal();
    }
  }

  function isSearchInputFocused() {
    return document.activeElement === inputEl || document.activeElement === desktopInputEl;
  }

  function handleKeydown(evt) {
    if (dialogEl?.open && evt.key === 'Escape') {
      closeSearchModal();
    }

    if (isSearchInputFocused() && (evt.key === 'ArrowDown' || evt.key === 'ArrowUp')) {
      if (filteredModules.length > 0) {
        evt.preventDefault();
        const delta = evt.key === 'ArrowDown' ? 1 : -1;
        selectedIndex = (selectedIndex + delta + filteredModules.length) % filteredModules.length;
      }
      return;
    }

    if (evt.key !== 'Enter' || filteredModules.length === 0) return;

    const result = selectedResult();
    if (!result) return;

    if (dialogEl?.open && document.activeElement === inputEl) {
      goto(resolve(`/${result.module.path}/${result.page}`));
      closeSearchModal();
      return;
    }

    if (!isMobile && dropdownOpen && document.activeElement === desktopInputEl) {
      goto(resolve(`/${result.module.path}/${result.page}`));
      dropdownOpen = false;
    }
  }
</script>

<div class="hidden md:block relative w-full max-w-xl mx-auto">
  <label
    class="input input-bordered flex items-center gap-2 w-full bg-neutral-100 text-blue-950"
    data-theme="synthwave"
  >
    <input
      bind:this={desktopInputEl}
      type="text"
      class="grow"
      placeholder="Buscar…"
      aria-label="Buscar"
      bind:value={searchTerm}
      onfocus={() => {
        dropdownOpen = !!searchTerm.trim();
        ensureModulesLoaded();
      }}
      oninput={() => (selectedIndex = 0)}
    />
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="currentColor"
      class="h-4 w-4 opacity-70"
    >
      <path
        fill-rule="evenodd"
        d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
        clip-rule="evenodd"
      />
    </svg>
  </label>
  {#if dropdownOpen}
    <ul
      class="absolute left-0 right-0 mt-1 bg-base-200 border border-base-300 rounded-box shadow-lg z-50 max-h-80 overflow-y-auto w-full"
    >
      {#if filteredModules.length > 0}
        {#each filteredModules as item, index (index)}
          <li>
            <a
              href={resolve(`/${item.module.path}/${item.page}`)}
              class={[
                'flex items-center justify-between px-3 py-2 hover:bg-base-300 transition',
                index === selectedIndex ? 'bg-base-300' : ''
              ]}
              onclick={() => (dropdownOpen = false)}
            >
              <span class="font-medium">{item.title || item.page}</span>
              <span class="text-xs opacity-70">{item.module.name}</span>
            </a>
          </li>
        {/each}
      {:else}
        <li class="px-3 py-2 text-sm opacity-70">Sin resultados</li>
      {/if}
    </ul>
  {/if}
</div>

<div class="block md:hidden">
  <button
    class="btn btn-ghost"
    aria-label="Buscar"
    onclick={() => {
      ensureModulesLoaded();
      openSearchModal();
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>
  </button>
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <!-- Escape key is handled by the window keydown handler; click closes only on the backdrop -->
  <dialog
    bind:this={dialogEl}
    class="modal"
    style="
    position: fixed;
    top: 5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 95vw;
    max-width: 600px;
    max-height: 45vh;
    border-radius: 0.75rem;
    margin: 0;
    overflow: hidden;
    z-index: 9999;
  "
    onclick={handleBackdropClick}
  >
    <!-- Stops click propagation from the modal content to the backdrop -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <form
      method="dialog"
      class="modal-box flex flex-col p-4 max-h-full min-h-0"
      onclick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        aria-label="Cerrar búsqueda"
        onclick={closeSearchModal}
      >
        ✕
      </button>

      <label
        class="input input-bordered flex items-center gap-2 w-full bg-neutral-100 text-blue-950 mb-3"
      >
        <input
          bind:this={inputEl}
          type="text"
          class="grow"
          placeholder="Buscar…"
          aria-label="Buscar"
          bind:value={searchTerm}
          onfocus={ensureModulesLoaded}
          oninput={() => {
            dropdownOpen = true;
            selectedIndex = 0;
            ensureModulesLoaded();
          }}
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          class="h-4 w-4 opacity-70"
        >
          <path
            fill-rule="evenodd"
            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
            clip-rule="evenodd"
          />
        </svg>
      </label>

      <div class="overflow-y-auto flex-1 rounded-b-box">
        {#if filteredModules.length > 0}
          <ul>
            {#each filteredModules as item, index (index)}
              <li>
                <a
                  href={resolve(`/${item.module.path}/${item.page}`)}
                  class={[
                    'flex items-center justify-between px-3 py-2 hover:bg-base-300 transition rounded-box',
                    index === selectedIndex ? 'bg-base-300' : ''
                  ]}
                  onclick={closeSearchModal}
                >
                  <span class="font-medium">{item.title || item.page}</span>
                  <span class="text-xs opacity-70">{item.module.name}</span>
                </a>
              </li>
            {/each}
          </ul>
        {:else if searchTerm.trim()}
          <p class="px-3 py-2 text-center text-sm opacity-70">Sin resultados</p>
        {/if}
      </div>
    </form>
  </dialog>
</div>
