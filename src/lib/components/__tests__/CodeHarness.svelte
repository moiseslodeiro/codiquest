<script>
  import Code from '../Code.svelte';

  let { code = '' } = $props();
</script>

<Code codeLang="js">{code}</Code>
