<script>
  export let items = [];
  export let ariaLabel = 'Menú de navegación';

  let open = false;
  let dropdownEl;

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

<svelte:window on:click={handleWindowClick} on:keydown={handleWindowKeydown} />

<nav aria-label={ariaLabel} class="hidden md:block">
  <ul class="menu menu-horizontal px-1">
    {#each items as item, index (index)}
      <li>
        <a href={item.href}>{item.label}</a>
      </li>
    {/each}
  </ul>
</nav>

<div class="dropdown dropdown-end md:hidden" class:dropdown-open={open} bind:this={dropdownEl}>
  <button
    type="button"
    class="btn btn-ghost rounded-btn"
    aria-label="Abrir menú"
    aria-haspopup="true"
    aria-expanded={open}
    on:click={toggleMenu}
  >
    ☰
  </button>
  <ul
    class="menu dropdown-content bg-base-100 rounded-box z-[1] mt-4 w-52 p-2 shadow"
    aria-label={ariaLabel}
  >
    {#each items as item, index (index)}
      <li>
        <a href={item.href} on:click={closeMenu}>{item.label}</a>
      </li>
    {/each}
  </ul>
</div>
