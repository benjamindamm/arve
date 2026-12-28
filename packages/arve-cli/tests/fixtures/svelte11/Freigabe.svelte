<script>
  let { label } = $props()
  let done = $state(false)
</script>

<button aria-pressed={done} onclick={() => (done = !done)}>
  {done ? 'Svelte erledigt' : label}
</button>
