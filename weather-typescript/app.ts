interface City {
    name: string;
    lat: number;
    lon: number;
}

let cities: City[] = [
    { name: "Tokyo", lat: 35, lon: 139 },
    { name: "London", lat: 51.5, lon: -0.12 }
];

function getCondition(code: number): string {
    if (code === 0) return "Sunny";
    if (code <= 3) return "Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    return "Stormy";
}

async function getData(): Promise<void> {

    const list = document.getElementById("data") as HTMLUListElement;
    const err = document.getElementById("err") as HTMLElement;

    list.innerHTML = "Loading...";
    err.innerHTML = "";

    try {
        const results = await Promise.all(
            cities.map(async (c) => {

                const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true`;

                const res = await fetch(url);

                if (!res.ok) {
                    throw new Error("API failed");
                }

                const d = await res.json();

                const temp: number = d.current_weather.temperature;
                const code: number = d.current_weather.weathercode;

                return {
                    name: c.name,
                    temp,
                    condition: getCondition(code)
                };
            })
        );

        list.innerHTML = "";

        results.forEach(r => {
            const li = document.createElement("li");
            li.textContent = `${r.name} - ${r.temp}°C - ${r.condition}`;
            list.appendChild(li);
        });

    } catch (e) {
        list.innerHTML = "";
        err.innerHTML = "Unable to load weather data";
        console.error(e);
    }
}

// Initial load
getData();

// Optional refresh button
document.getElementById("refreshBtn")?.addEventListener("click", getData);