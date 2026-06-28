# 🌊 Temperatura del agua en Bermeo

Una web minimalista, en forma de calendario, que muestra la temperatura del
mar en Bermeo (costa vasca) día a día.

![estilo calendario minimalista](https://img.shields.io/badge/estilo-calendario%20minimalista-blue)

## ¿Cómo funciona?

- **Datos**: API gratuita de [Open-Meteo](https://open-meteo.com) (Marine
  Weather), sin necesidad de clave. Se piden las coordenadas de Bermeo
  (43.42° N, -2.72° E) y la temperatura media diaria del mar.
- **Front-end**: HTML + CSS + JavaScript puro, sin frameworks ni dependencias.
- Cada celda del calendario se colorea según la temperatura (azul = frío,
  rojo = cálido).

## Estructura del proyecto

| Archivo | Qué contiene |
|---|---|
| `index.html` | La estructura de la página |
| `styles.css` | Los estilos (aspecto minimalista) |
| `app.js`     | La lógica: pedir datos a la API y dibujar el calendario |

## Verlo en local

Necesitas Python (incluido en la mayoría de equipos):

```bash
python -m http.server 5500 --directory .
```

Luego abre <http://localhost:5500> en el navegador.

---

Proyecto de aprendizaje hecho con [Claude Code](https://claude.com/claude-code).
