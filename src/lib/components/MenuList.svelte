<script>
  import { resolve } from '$app/paths';

  let { items = [], ariaLabel = 'Menú de navegación' } = $props();

  let open = $state(false);
  let dropdownEl = $state();

  function handleWindowClick(event) {
    if (open && dropdownEl && !dropdownEl.contains(event.target)) {
      open = false;
    }
  }

  function handleWindowKeydown(event) {
    if (event.key === 'Escape') {
      open = false;
    }
  }

  function toggleMenu() {
    open = !open;
  }

  function closeMenu() {
    open = false;
  }
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

<nav aria-label={ariaLabel} class="hidden md:block">
  <ul class="menu menu-horizontal px-1">
    {#each items as item, index (index)}
      <li>
        <a href={resolve(item.href)}>{item.label}</a>
      </li>
    {/each}
  </ul>
</nav>

<div class={['dropdown dropdown-end md:hidden', open && 'dropdown-open']} bind:this={dropdownEl}>
  <button
    type="button"
    class="btn btn-ghost rounded-btn"
    aria-label="Abrir menú"
    aria-haspopup="true"
    aria-expanded={open}
    onclick={toggleMenu}
  >
    ☰
  </button>
  <ul
    class="menu dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-52 p-2 shadow"
    aria-label={ariaLabel}
  >
    {#each items as item, index (index)}
      <li>
        <a href={resolve(item.href)} onclick={closeMenu}>{item.label}</a>
      </li>
    {/each}
  </ul>
</div>
