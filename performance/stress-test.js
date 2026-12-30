import http from 'k6/http';
import { check, sleep } from 'k6';

const tokens = (__ENV.DOWNLOAD_TOKENS || '').split(',').map(t => t.trim()).filter(Boolean);
const baseUrl = 'http://localhost:8080';

export const options = {
    stages: [
        { duration: '1m', target: 10 },
        { duration: '1m', target: 20 },
        { duration: '1m', target: 50 },
        { duration: '2m', target: 50 },
        { duration: '1m', target: 0 }
    ]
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


