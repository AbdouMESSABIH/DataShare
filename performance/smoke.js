import http from 'k6/http';
import { check,sleep } from 'k6';

const token = __ENV.DOWNLOAD_TOKEN;
const baseUrl = 'http://localhost:8080';

export const options = {
    vus: 1,
    duration: "30s"
};

export default function () {
    const response = http.get(`${baseUrl}/api/download/${token}/file`);
    check(response, {
    'status HTTP 200': (res) => res.status === 200,
});

    sleep(2);
}