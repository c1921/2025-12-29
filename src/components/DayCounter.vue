<script setup lang="ts">
import { useDayCycle } from "../composables/useDayCycle";

const { day, running, speed, toggle, reset, setSpeed } = useDayCycle(1000);
</script>

<template>
  <section class="panel">
    <div class="time-card">
      <div class="label">Day</div>
      <div class="value">第 {{ day }} 天</div>
    </div>
    <div class="time-card">
      <div class="label">Cycle</div>
      <div class="value">1000ms / 天</div>
    </div>
    <div class="time-card">
      <div class="label">Speed</div>
      <div class="value">x{{ speed }}</div>
    </div>
  </section>

  <section class="controls">
    <button class="primary" type="button" @click="toggle">
      {{ running ? "暂停" : "继续" }}
    </button>
    <button type="button" @click="setSpeed(1)">1x</button>
    <button type="button" @click="setSpeed(5)">5x</button>
    <button type="button" @click="setSpeed(10)">10x</button>
    <button class="ghost" type="button" @click="reset">重置</button>
  </section>
</template>
