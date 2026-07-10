import { getWeather } from "./util/weather.js";

const dateTime = new Date();
const year = dateTime.getFullYear().toString();
const month = (dateTime.getMonth()+1).toString().padStart(2, 0);
const date = dateTime.getDate().toString().padStart(2, 0);
const time = dateTime.getHours().toString().padStart(2, 0);
const minute = dateTime.getMinutes().toString().padStart(2, 0);

var data = await getWeather(year + month + date, time + minute);

console.log(data.response.body.items);