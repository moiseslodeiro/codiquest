<script>
  import ChooseOption from '../ChooseOption.svelte';

  export let text;
  export let order;
  export let questionType;
  export let id;
  export let onMessage;
</script>

<ChooseOption {text} {order} {questionType} {id} on:message={(event) => onMessage(event.detail)} />
