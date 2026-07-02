import { check, sleep } from 'k6';

export const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

/** Standard response validation used by every scenario. */
export function checkResponse(res, name, expectedStatus = 200) {
  return check(res, {
    [`${name}: status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`${name}: response time < 1500ms`]: (r) => r.timings.duration < 1500,
    [`${name}: body is not empty`]: (r) => r.body && r.body.length > 0
  });
}

/** Random pause between actions to simulate real users (default 1–3s). */
export function think(min = 1, max = 3) {
  sleep(Math.random() * (max - min) + min);
}

/** Random item from an array — handy for data-driven requests. */
export function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

/** Common headers; extend with auth tokens as needed. */
export function defaultHeaders(extra = {}) {
  return {
    'Content-Type': 'application/json',
    'User-Agent': 'k6-load-test',
    ...extra
  };
}
