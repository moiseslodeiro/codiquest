<script>
  let {
    enableCheckButton,
    isSolved = false,
    inTestMode = false,
    text = 'Comprobar',
    onCheckSolution
  } = $props();

  function handleClick() {
    onCheckSolution?.({ checkSolution: 1 });
  }
</script>

<button
  disabled={!enableCheckButton}
  id="checksolution"
  onclick={handleClick}
  class={['btn btn-primary w-full lg:w-1/4', (isSolved || inTestMode) && 'hidden']}
>
  {text}
</button>
