import http from 'k6/http';
import { check, sleep } from 'k6';

const tokens = (__ENV.DOWNLOAD_TOKENS || '').split(',').map(t => t.trim()).filter(Boolean);
const baseUrl = 'http://localhost:8080';

export const options = {
    stages: [
        { duration: '30s', target: 5 },
        { duration: '5s', target: 50 },
        { duration: '30s', target: 50 },
        { duration: '5s', target: 5 },
        { duration: '30s', target: 5 },
        { duration: '5s', target: 0 }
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


