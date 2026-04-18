"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
let cities = [
    { name: "Tokyo", lat: 35, lon: 139 },
    { name: "London", lat: 51.5, lon: -0.12 }
];
function getCondition(code) {
    if (code === 0)
        return "Sunny";
    if (code <= 3)
        return "Cloudy";
    if (code <= 48)
        return "Foggy";
    if (code <= 67)
        return "Rainy";
    if (code <= 77)
        return "Snowy";
    return "Stormy";
}
function getData() {
    return __awaiter(this, void 0, void 0, function* () {
        const list = document.getElementById("data");
        const err = document.getElementById("err");
        list.innerHTML = "Loading...";
        err.innerHTML = "";
        try {
            const results = yield Promise.all(cities.map((c) => __awaiter(this, void 0, void 0, function* () {
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true`;
                const res = yield fetch(url);
                if (!res.ok) {
                    throw new Error("API failed");
                }
                const d = yield res.json();
                const temp = d.current_weather.temperature;
                const code = d.current_weather.weathercode;
                return {
                    name: c.name,
                    temp,
                    condition: getCondition(code)
                };
            })));
            list.innerHTML = "";
            results.forEach(r => {
                const li = document.createElement("li");
                li.textContent = `${r.name} - ${r.temp}°C - ${r.condition}`;
                list.appendChild(li);
            });
        }
        catch (e) {
            list.innerHTML = "";
            err.innerHTML = "Unable to load weather data";
            console.error(e);
        }
    });
}
// Initial load
getData();
// Optional refresh button
(_a = document.getElementById("refreshBtn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", getData);
