<script setup lang="ts">
import DayCounter from "./components/DayCounter.vue";
</script>

<template>
  <main class="container">
    <header class="title">
      <div class="badge">Single Player</div>
    </header>
    <DayCounter />
  </main>
</template>

<style>
:root {
  font-family: "Alegreya Sans", "Trebuchet MS", sans-serif;
  font-size: 16px;
  line-height: 1.5;
  font-weight: 400;
  color: #e6e9f2;
  background-color: #0f121a;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  background: radial-gradient(circle at top, #1d2431, #0f121a 55%, #0b0d13);
}

.container {
  margin: 0 auto;
  padding: 10vh 8vw 6vh;
  max-width: 960px;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.title {
  text-align: left;
  display: grid;
  gap: 0.5rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background: #e6e9f2;
  color: #10131c;
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.subtitle {
  margin: 0;
  color: #9aa3b5;
}

h1 {
  margin: 0;
  font-size: clamp(2.2rem, 4vw, 3.5rem);
  letter-spacing: 0.05em;
}

.panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.25rem;
}

.time-card {
  background: rgba(20, 25, 35, 0.75);
  border: 1px solid rgba(230, 233, 242, 0.08);
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 12px 24px rgba(4, 6, 12, 0.45);
  backdrop-filter: blur(6px);
  display: grid;
  gap: 0.5rem;
}

.label {
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: #8a93a5;
}

.value {
  font-size: clamp(1.6rem, 2.5vw, 2.4rem);
  font-weight: 600;
  color: #f1f4ff;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

button {
  border: none;
  border-radius: 999px;
  padding: 0.75rem 1.6rem;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: inherit;
  background: #1a2130;
  color: #e6e9f2;
  box-shadow: 0 10px 18px rgba(4, 6, 12, 0.45);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 22px rgba(32, 44, 60, 0.18);
}

button:active {
  transform: translateY(0);
  box-shadow: 0 8px 16px rgba(32, 44, 60, 0.12);
}

.primary {
  background: #e6e9f2;
  color: #10131c;
}

.ghost {
  background: transparent;
  border: 1px solid rgba(230, 233, 242, 0.2);
  box-shadow: none;
}

@media (max-width: 720px) {
  .container {
    padding-top: 6vh;
  }

  .controls {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
