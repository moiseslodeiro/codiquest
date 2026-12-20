<script>
  import CheckButton from '../CheckButton.svelte';

  export let enableCheckButton;
  export let onCheckSolution;
</script>

<CheckButton {enableCheckButton} on:checkSolution={(event) => onCheckSolution(event.detail)} />
