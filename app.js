// ============================================================
//  Temperatura del agua en Bermeo — lógica de la página
// ============================================================

// Coordenadas de Bermeo (costa vasca)
const LAT = 43.42;
const LON = -2.72;

// Etiquetas en español. La semana empieza en lunes (formato europeo).
const WEEKDAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

// ------------------------------------------------------------
//  1) Pedir los datos a la API de Open-Meteo
// ------------------------------------------------------------

// Construye la dirección (URL) de la API con todos sus parámetros
function buildUrl() {
  const params = new URLSearchParams({
    latitude: LAT,
    longitude: LON,
    daily: "sea_surface_temperature_mean", // temperatura media diaria
    timezone: "auto",
    past_days: "31",      // 31 días hacia atrás (cubre el mes actual)
    forecast_days: "7",   // 7 días de previsión hacia delante
  });
  return `https://marine-api.open-meteo.com/v1/marine?${params}`;
}

// Pide los datos y los devuelve como un "mapa": fecha -> temperatura
async function fetchTemperatures() {
  const res = await fetch(buildUrl());
  if (!res.ok) throw new Error(`La API respondió con el código ${res.status}`);

  const data = await res.json();
  const temps = new Map();
  data.daily.time.forEach((fecha, i) => {
    temps.set(fecha, data.daily.sea_surface_temperature_mean[i]);
  });
  return temps;
}

// ------------------------------------------------------------
//  2) Utilidades
// ------------------------------------------------------------

// Convierte una temperatura en un color (azul frío -> rojo cálido)
function tempToColor(temp) {
  if (temp == null) return "transparent";
  // Rango típico del mar Cantábrico: ~11°C en invierno, ~24°C en verano
  const min = 11;
  const max = 24;
  const t = Math.max(0, Math.min(1, (temp - min) / (max - min))); // 0..1
  const hue = 210 - t * 210; // 210 = azul, 0 = rojo
  return `hsl(${hue}, 70%, 90%)`;
}

// Devuelve la fecha en formato "AAAA-MM-DD" (igual que usa la API)
function isoDate(year, month, day) {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

// ------------------------------------------------------------
//  3) Dibujar en la página
// ------------------------------------------------------------

// Pinta la cabecera con los días de la semana
function renderWeekdays() {
  const container = document.getElementById("weekdays");
  container.innerHTML = WEEKDAYS.map((d) => `<span>${d}</span>`).join("");
}

// Pinta el calendario del mes actual
function renderCalendar(temps) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0 = enero, 11 = diciembre

  document.getElementById("month-label").textContent =
    `${MONTHS[month]} de ${year}`;

  const calendar = document.getElementById("calendar");
  calendar.innerHTML = ""; // limpiamos el aviso de "Cargando…"

  // ¿En qué día de la semana cae el día 1? Ajustado para empezar en lunes.
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  // Número de días del mes (el día 0 del mes siguiente = último de este)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Celdas vacías antes del día 1, para alinear con el día de la semana
  for (let i = 0; i < firstWeekday; i++) {
    const empty = document.createElement("div");
    empty.className = "cell empty";
    calendar.appendChild(empty);
  }

  // Una celda por cada día del mes
  for (let day = 1; day <= daysInMonth; day++) {
    const fecha = isoDate(year, month, day);
    const temp = temps.get(fecha);

    const cell = document.createElement("div");
    cell.className = "cell";
    cell.style.backgroundColor = tempToColor(temp);
    if (day === today.getDate()) cell.classList.add("today");

    cell.innerHTML = `
      <span class="day">${day}</span>
      <span class="temp">${temp != null ? temp.toFixed(1) + "°" : "·"}</span>
    `;
    calendar.appendChild(cell);
  }
}

// ------------------------------------------------------------
//  4) Punto de entrada: arranca todo
// ------------------------------------------------------------
async function main() {
  renderWeekdays();
  try {
    const temps = await fetchTemperatures();
    renderCalendar(temps);
  } catch (err) {
    document.getElementById("status").textContent =
      "No se pudieron cargar los datos: " + err.message;
  }
}

main();
