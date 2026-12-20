<script>
  let {
    checked = false,
    title = 'Tab',
    inTestMode = false,
    name = 'group_tabs',
    children
  } = $props();
</script>

<input
  type="radio"
  class={{ tab: true, hidden: inTestMode }}
  {name}
  role="tab"
  aria-label={title}
  {checked}
/>

<div role="tabpanel" class="tab-content mt-5 overflow-x-auto">
  {@render children?.()}
</div>
