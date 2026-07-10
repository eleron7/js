import path from 'path';
import {fileURLToPath} from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', 'service.conf')});

// 공공 데이터 포털 초 단기 예보
// PTY (강수 형태) - 없음(0), 비(1), 비/눈(2), 눈(3), 소나기(4), 빗방울(5), 빗방울눈날림(6)
// REH (습도)
// T1H (기온)
// UUU (동서 바람 성분)
// VEC (풍향)
// VVV (남북 바람 성분)
// WSD (풍속)
export async function getWeather(date, time) {
    const queryParams = new URLSearchParams({
        serviceKey: process.env.data_portal_api_key,
        pageNo: 1,
        numOfRows: 1000,
        dataType: 'JSON',
        base_date: date, // yyMMdd
        base_time: time, // hh:mm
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