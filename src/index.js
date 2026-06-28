import { getWeather } from "./util/weather.js";

var data = await getWeather();
console.log(data.response.body.items);