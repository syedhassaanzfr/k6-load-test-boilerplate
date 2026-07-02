/**
 * Centralised k6 options — pick a profile with:  k6 run -e PROFILE=load main.js
 * Profiles: smoke | load | stress | spike | soak
 */

export const thresholds = {
  http_req_failed: ['rate<0.01'],          // < 1% errors
  http_req_duration: ['p(95)<800', 'p(99)<1500'],
  checks: ['rate>0.99']
};

const profiles = {
  // Minimal run to verify the script and system under test are alive.
  smoke: {
    vus: 1,
    duration: '30s',
    thresholds
  },

  // Average expected traffic.
  load: {
    stages: [
      { duration: '2m', target: 20 },   // ramp up
      { duration: '5m', target: 20 },   // steady state
      { duration: '1m', target: 0 }     // ramp down
    ],
    thresholds
  },

  // Push beyond normal capacity to find the breaking point.
  stress: {
    stages: [
      { duration: '2m', target: 50 },
      { duration: '3m', target: 100 },
      { duration: '3m', target: 200 },
      { duration: '2m', target: 0 }
    ],
    thresholds
  },

  // Sudden surge, then recovery.
  spike: {
    stages: [
      { duration: '30s', target: 5 },
      { duration: '30s', target: 150 },
      { duration: '1m', target: 150 },
      { duration: '30s', target: 5 },
      { duration: '1m', target: 0 }
    ],
    thresholds
  },

  // Sustained load over a long period to expose leaks/degradation.
  soak: {
    stages: [
      { duration: '3m', target: 20 },
      { duration: '2h', target: 20 },
      { duration: '3m', target: 0 }
    ],
    thresholds
  }
};

export function getOptions(profile = 'smoke') {
  const selected = profiles[profile];
  if (!selected) {
    throw new Error(`Unknown PROFILE "${profile}". Use one of: ${Object.keys(profiles).join(', ')}`);
  }
  return selected;
}
