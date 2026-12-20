<script>
  import ChooseOption from '../ChooseOption.svelte';

  let { text, order, questionType, id, onMessage } = $props();
</script>

<ChooseOption {text} {order} {questionType} {id} {onMessage} />
