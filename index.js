// 1. Importar la librería Express
const express = require("express");

// 2. Crear una instancia de la aplicación Express
const app = express();

// 3. Definir el puerto en el que escuchará nuestro servidor.
// Usará el puerto que nos asigne Render, o el 3001 si estamos en nuestra Mac.
const PORT = process.env.PORT || 3001;

// 4. Definir la ruta principal de nuestra API
// Cuando alguien visite 'http://nuestra-url/api/v1/dashboard', se ejecutará esta función.
app.get("/api/v1/dashboard", (req, res) => {
  // Creamos un objeto con datos falsos. La estructura es importante.
  const fakeData = {
    inflation: { label: "Inflación", value: 5.2, date: "2025-07-15" },
    dollar_blue: { label: "Dólar Blue", value: 1150, date: "2025-08-01" },
    country_risk: { label: "Riesgo País", value: 1250, date: "2025-08-01" },
    reserves: { label: "Reservas BCRA", value: 30100, date: "2025-07-31" },
  };

  // Le decimos a Express que responda con estos datos en formato JSON.
  res.json(fakeData);
});

// 5. Iniciar el servidor y ponerlo a escuchar peticiones en el puerto definido.
app.listen(PORT, () => {
  console.log(`¡Servidor escuchando en el puerto ${PORT}!`);
});
