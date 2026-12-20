<script>
  import { base } from '#lib/services/paths.js';

  let {
    type = '',
    message = undefined,
    icon = undefined,
    label = undefined,
    colorClass = undefined,
    iconSize = 6,
    children
  } = $props();

  let display = $derived.by(() => {
    switch (type.toUpperCase()) {
      case 'NOTE':
        return {
          icon: icon || 'info',
          label: label || 'Note',
          colorClass: 'border-blue-500 text-blue-800'
        };
      case 'TIP':
        return {
          icon: icon || 'lightbulb',
          label: label || 'Tip',
          colorClass: 'border-blue-500 text-cyan-800'
        };
      case 'IMPORTANT':
        return {
          icon: icon || 'important',
          label: 'Important',
          colorClass: 'border-purple-500 text-purple-800'
        };
      case 'WARNING':
        return {
          icon: icon || 'warning',
          label: label || 'Warning',
          colorClass: 'border-yellow-600 text-yellow-900'
        };
      case 'CAUTION':
        return {
          icon: icon || 'caution',
          label: label || 'Caution',
          colorClass: 'border-orange-600 text-orange-900'
        };
      default:
        return {
          icon: icon || 'info',
          label: label || 'Note',
          colorClass: colorClass || 'border-gray-400 text-gray-800 bg-gray-50'
        };
    }
  });
</script>

<div class={`flex gap-3 border-l-4 p-4 my-2 ${display.colorClass}`}>
  <div class="pt-1">
    <img src={`${base}/icons/${display.icon}.svg`} alt="icon" class="w-{iconSize} h-{iconSize}" />
  </div>
  <div>
    <h3 class="font-semibold mb-1">{display.label}</h3>
    <div class="text-sm">
      {#if children}{@render children()}{:else}{message}{/if}
    </div>
  </div>
</div>
