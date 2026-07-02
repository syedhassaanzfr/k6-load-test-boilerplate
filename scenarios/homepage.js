import http from 'k6/http';
import { group } from 'k6';
import { Trend } from 'k6/metrics';
import { BASE_URL, checkResponse, think } from '../utils/helpers.js';

const homepageDuration = new Trend('homepage_duration', true);

/** Simple GET journey: land on the homepage. */
export function homepageScenario() {
  group('Homepage', () => {
    const res = http.get(BASE_URL, { tags: { page: 'home' } });
    homepageDuration.add(res.timings.duration);
    checkResponse(res, 'homepage');
    think();
  });
}
