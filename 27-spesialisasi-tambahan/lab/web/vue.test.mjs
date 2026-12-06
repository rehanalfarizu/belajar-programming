import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { useService, renderReport } from './vue.mjs';

test('state Vue terhitung ulang dan SSR meng-escape nilai', async () => {
  const state = useService();
  assert.equal(state.result.value.ready, true);
  state.service.value = '<asing>';
  assert.equal(state.result.value.ready, false);
  const html = await renderToString(createSSRApp({ render: () => renderReport(state) }));
  assert.match(html, /&lt;asing&gt;: tidak tersedia/);
});
