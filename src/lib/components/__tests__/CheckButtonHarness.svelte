<script>
  import CheckButton from '../CheckButton.svelte';

  let { enableCheckButton, onCheckSolution } = $props();
</script>

<CheckButton {enableCheckButton} {onCheckSolution} />
