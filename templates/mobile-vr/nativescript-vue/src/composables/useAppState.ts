import { ref } from 'vue';

const count = ref(0);

export function useAppState() {
  const increment = () => {
    count.value += 1;
  };
  return { count, increment };
}
