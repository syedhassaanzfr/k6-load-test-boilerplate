import http from 'k6/http';
import { group } from 'k6';
import { BASE_URL, checkResponse, defaultHeaders, think } from '../utils/helpers.js';

/**
 * Example API journey (GET + POST). Adapt paths/payloads to your API.
 * Against the default target (quickpizza.grafana.com — k6's demo app)
 * it exercises real endpoints.
 */
export function apiScenario() {
  group('API: read', () => {
    const res = http.get(`${BASE_URL}/api/tools`, {
      headers: defaultHeaders({ Authorization: 'token abcdef0123456789' }),
      tags: { endpoint: 'tools' }
    });
    checkResponse(res, 'GET tools');
    think();
  });

  group('API: write', () => {
    const payload = JSON.stringify({
      maxCaloriesPerSlice: 500,
      mustBeVegetarian: false,
      excludedIngredients: [],
      excludedTools: [],
      maxNumberOfToppings: 5,
      minNumberOfToppings: 2,
      customName: `k6-vu${__VU}-iter${__ITER}`
    });
    const res = http.post(`${BASE_URL}/api/pizza`, payload, {
      headers: defaultHeaders({ Authorization: 'token abcdef0123456789' }),
      tags: { endpoint: 'pizza' }
    });
    checkResponse(res, 'POST pizza');
    think();
  });
}
