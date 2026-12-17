<script setup>
// Return pointer users to Slidev navigation, but keep keyboard activation and
// widgets which use arrows (pixel pickers, range inputs, selects) accessible.
function releasePointerButton(event) {
  if (!event.detail) return
  const button = event.target.closest('button, summary')
  if (button && !button.matches('.photo-picker, .plane')) button.blur()
}

function leaveControl(event) {
  if (!event.target.matches('button, input, select, summary, textarea')) return
  event.stopPropagation()
  event.preventDefault()
  event.target.blur()
}
</script>

<template>
  <div class="slidev-layout lecture" @click.capture="releasePointerButton" @keydown.esc.capture="leaveControl"><slot/></div>
</template>
