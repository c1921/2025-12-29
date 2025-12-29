import { onBeforeUnmount, onMounted, ref, watch } from "vue";

export function useDayCycle(dayLengthMs = 1000) {
  const day = ref(1);
  const running = ref(true);
  const speed = ref(1);

  let timerId: number | null = null;

  function start() {
    stop();
    timerId = window.setInterval(() => {
      if (running.value) {
        day.value += 1;
      }
    }, dayLengthMs / speed.value);
  }

  function stop() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function toggle() {
    running.value = !running.value;
  }

  function reset() {
    day.value = 1;
  }

  function setSpeed(next: number) {
    speed.value = Math.max(1, next);
  }

  onMounted(start);
  onBeforeUnmount(stop);
  watch(speed, start);

  return {
    day,
    running,
    speed,
    toggle,
    reset,
    setSpeed,
  };
}
