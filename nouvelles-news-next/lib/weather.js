export const STATES = [
  { name: "Abia", capital: "Umuahia", lat: 5.532, lon: 7.486 },
  { name: "Adamawa", capital: "Yola", lat: 9.2035, lon: 12.4954 },
  { name: "Akwa Ibom", capital: "Uyo", lat: 5.0377, lon: 7.9128 },
  { name: "Anambra", capital: "Awka", lat: 6.21, lon: 7.07 },
  { name: "Bauchi", capital: "Bauchi", lat: 10.3158, lon: 9.8442 },
  { name: "Bayelsa", capital: "Yenagoa", lat: 4.9267, lon: 6.2676 },
  { name: "Benue", capital: "Makurdi", lat: 7.7337, lon: 8.5214 },
  { name: "Borno", capital: "Maiduguri", lat: 11.8333, lon: 13.15 },
  { name: "Cross River", capital: "Calabar", lat: 4.9757, lon: 8.3417 },
  { name: "Delta", capital: "Asaba", lat: 6.198, lon: 6.733 },
  { name: "Ebonyi", capital: "Abakaliki", lat: 6.3249, lon: 8.1137 },
  { name: "Edo", capital: "Benin City", lat: 6.335, lon: 5.6037 },
  { name: "Ekiti", capital: "Ado-Ekiti", lat: 7.6211, lon: 5.2214 },
  { name: "Enugu", capital: "Enugu", lat: 6.4584, lon: 7.5464 },
  { name: "FCT", capital: "Abuja", lat: 9.0765, lon: 7.3986 },
  { name: "Gombe", capital: "Gombe", lat: 10.2897, lon: 11.1673 },
  { name: "Imo", capital: "Owerri", lat: 5.4836, lon: 7.0333 },
  { name: "Jigawa", capital: "Dutse", lat: 11.7561, lon: 9.3389 },
  { name: "Kaduna", capital: "Kaduna", lat: 10.5105, lon: 7.4165 },
  { name: "Kano", capital: "Kano", lat: 12.0022, lon: 8.5919 },
  { name: "Katsina", capital: "Katsina", lat: 12.9908, lon: 7.6018 },
  { name: "Kebbi", capital: "Birnin Kebbi", lat: 12.4539, lon: 4.1975 },
  { name: "Kogi", capital: "Lokoja", lat: 7.8023, lon: 6.7333 },
  { name: "Kwara", capital: "Ilorin", lat: 8.4966, lon: 4.5421 },
  { name: "Lagos", capital: "Ikeja", lat: 6.5244, lon: 3.3792 },
  { name: "Nasarawa", capital: "Lafia", lat: 8.4939, lon: 8.5153 },
  { name: "Niger", capital: "Minna", lat: 9.6139, lon: 6.5569 },
  { name: "Ogun", capital: "Abeokuta", lat: 7.1475, lon: 3.3619 },
  { name: "Ondo", capital: "Akure", lat: 7.2571, lon: 5.2058 },
  { name: "Osun", capital: "Osogbo", lat: 7.7827, lon: 4.5418 },
  { name: "Oyo", capital: "Ibadan", lat: 7.3775, lon: 3.947 },
  { name: "Plateau", capital: "Jos", lat: 9.8965, lon: 8.8583 },
  { name: "Rivers", capital: "Port Harcourt", lat: 4.8156, lon: 7.0498 },
  { name: "Sokoto", capital: "Sokoto", lat: 13.0059, lon: 5.2476 },
  { name: "Taraba", capital: "Jalingo", lat: 8.8937, lon: 11.3596 },
  { name: "Yobe", capital: "Damaturu", lat: 11.747, lon: 11.9608 },
  { name: "Zamfara", capital: "Gusau", lat: 12.1704, lon: 6.664 },
];

export function describe(code) {
  if (code === 0) return { text: "Clear", icon: "☀️", kind: "clear" };
  if (code === 1) return { text: "Mostly Clear", icon: "🌤️", kind: "mostly" };
  if (code === 2) return { text: "Partly Cloudy", icon: "⛅", kind: "partly" };
  if (code === 3) return { text: "Overcast", icon: "☁️", kind: "cloudy" };
  if (code === 45 || code === 48) return { text: "Fog", icon: "🌫️", kind: "fog" };
  if (code >= 51 && code <= 57) return { text: "Drizzle", icon: "🌦️", kind: "drizzle" };
  if (code >= 61 && code <= 67) return { text: "Rain", icon: "🌧️", kind: "rain" };
  if (code >= 71 && code <= 77) return { text: "Snow", icon: "❄️", kind: "snow" };
  if (code >= 80 && code <= 82) return { text: "Showers", icon: "🌧️", kind: "showers" };
  if (code >= 95) return { text: "Thunderstorm", icon: "⛈️", kind: "storm" };
  return { text: "Cloudy", icon: "☁️", kind: "cloudy" };
}

const CACHE_MINUTES = 30;
const inflight = {};

function readCache(key) {
  try {
    const raw = localStorage.getItem(`wx4:${key}`);
    if (!raw) return null;
    const { t, data } = JSON.parse(raw);
    if (Date.now() - t > CACHE_MINUTES * 60 * 1000) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(`wx4:${key}`, JSON.stringify({ t: Date.now(), data }));
  } catch {}
}

function shape(json, spot) {
  const cur = json.current;
  const d = json.daily;
  const now = describe(cur.weather_code);

  const days = d.time.map((date, i) => {
    const w = describe(d.weather_code[i]);
    const dt = new Date(`${date}T12:00:00`);
    const dow = dt.getDay();
    return {
      date,
      label: i === 0 ? "Today" : dt.toLocaleDateString("en-US", { weekday: "short" }),
      long: i === 0 ? "Today" : dt.toLocaleDateString("en-US", { weekday: "long" }),
      dateText: dt.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      high: Math.round(d.temperature_2m_max[i]),
      low: Math.round(d.temperature_2m_min[i]),
      rain: d.precipitation_probability_max?.[i] ?? null,
      icon: w.icon,
      kind: w.kind,
      condition: w.text,
      weekend: dow === 6 || dow === 0,
    };
  });

  const hourly = [];
  if (json.hourly?.time) {
    const start = Math.max(0, json.hourly.time.findIndex((x) => x >= cur.time));
    for (let i = start; i < Math.min(start + 6, json.hourly.time.length); i++) {
      const w = describe(json.hourly.weather_code[i]);
      hourly.push({
        time: i === start ? "Now" : json.hourly.time[i].slice(11, 16),
        temp: Math.round(json.hourly.temperature_2m[i]),
        icon: w.icon,
        kind: w.kind,
        condition: w.text,
        rain: json.hourly.precipitation_probability?.[i] ?? null,
      });
    }
  }

  return {
    hourly,
    state: spot.name,
    capital: spot.capital,
    tempC: Math.round(cur.temperature_2m),
    feelsLike: Math.round(cur.apparent_temperature),
    condition: now.text,
    icon: now.icon,
    kind: now.kind,
    humidity: cur.relative_humidity_2m,
    wind: Math.round(cur.wind_speed_10m),
    updated: cur.time.slice(11, 16),
    days,
  };
}

export function loadWeather(stateName) {
  const spot =
    STATES.find((s) => s.name === stateName) || STATES.find((s) => s.name === "Lagos");

  const cached = readCache(spot.name);
  if (cached) return Promise.resolve(cached);
  if (inflight[spot.name]) return inflight[spot.name];

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code` +
    `&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&timezone=Africa%2FLagos&forecast_days=7`;

  inflight[spot.name] = fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error("Weather request failed");
      return r.json();
    })
    .then((json) => {
      const data = shape(json, spot);
      writeCache(spot.name, data);
      return data;
    })
    .finally(() => {
      delete inflight[spot.name];
    });

  return inflight[spot.name];
}