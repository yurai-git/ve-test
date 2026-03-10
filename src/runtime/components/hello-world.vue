<template>
  <div :class="helloWorldStyle">
    Hello, world!
  </div>
</template>

<script lang="ts" setup>
import { helloWorldStyle } from '../composables/hello-world.css'
</script>
