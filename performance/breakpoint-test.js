import http from 'k6/http';
import { check, sleep } from 'k6';

const tokens = (__ENV.DOWNLOAD_TOKENS || '').split(',').map(t => t.trim()).filter(Boolean);
const baseUrl = 'http://localhost:8080';

export const options = {
    stages: [
        { duration: '1m', target: 50 },
        { duration: '1m', target: 100 },
        { duration: '1m', target: 200 },
        { duration: '1m', target: 300 },
        { duration: '1m', target: 400 },
        { duration: '1m', target: 500 }
    ],
    thresholds: {
        http_req_failed: [
            { threshold: 'rate<0.05', abortOnFail: true }
        ],
        http_req_duration: [
            { threshold: 'p(95)<1000', abortOnFail: true }
        ]
    }
};
export default function () {
    const token = tokens[(__VU - 1 + __ITER) % tokens.length];
    const response = http.get(`${baseUrl}/api/download/${token}/file`);
    if (response.status !== 200) {
        console.log(`Erreur HTTP : ${response.status}`);
    }
    check(response, {
    'status HTTP 200': (res) => res.status === 200,
});
    sleep(2);
}


