import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', 'service.conf')});

export async function getWeather() {
    const queryParams = new URLSearchParams({
        serviceKey: process.env.data_portal_api_key,
        pageNo: 1,
        numOfRows: 1000,
        dataType: 'JSON',
        base_date: '20260628',
        base_time: '1100',
        nx: 61,
        ny: 126
    });

    try {
        const response = await fetch(`${process.env.data_portal_api_url}?${queryParams.toString()}`);
        if (!response.ok) {
            throw new Error(response.status);
        }
        return response.json();
    } catch(error) {
        console.error(error);
    }
}