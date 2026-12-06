import { computed, h, ref } from 'vue';
import catalog from './status.cjs';

export function useService(initial = 'booking') {
  const service = ref(initial);
  const result = computed(() => catalog.status(service.value));
  return { service, result };
}

export function renderReport(serviceState) {
  const { service, ready } = serviceState.result.value;
  return h('main', [h('h1', 'Status layanan'), h('p', `${service}: ${ready ? 'siap' : 'tidak tersedia'}`)]);
}
