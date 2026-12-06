const { test, expect } = require('@jest/globals');
const { status } = require('./status.cjs');

test('status layanan sah dan tidak tercantum', () => {
  expect(status('booking')).toEqual({ service: 'booking', ready: true });
  expect(status('unknown')).toMatchObject({ ready: false });
});
