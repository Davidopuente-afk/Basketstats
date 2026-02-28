# Baloncesto Arcangel - Estadísticas

Aplicación web para gestión de estadísticas de baloncesto.

## 🚀 Instalación

1. Descarga o clona este repositorio
2. Abre `index.html` en cualquier navegador moderno
3. ¡Listo! No requiere instalación ni servidor

## 📱 Uso

- **Equipos**: Gestiona tus equipos y categorías
- **Jugadores**: Añade jugadores con fotos y asígnales equipos
- **Partidos**: Programa y registra partidos
- **En Vivo**: Registra estadísticas durante el partido en tiempo real
- **Estadísticas**: Consulta promedios por equipo

## 🧪 Datos de Prueba

Para probar la aplicación con datos de ejemplo:

1. Abre la consola del navegador (F12)
2. Ejecuta: `loadSampleData()`
3. Recarga la página

## 💻 Comandos Avanzados

Para realizar acciones administrativas rápidas, puedes abrir la consola de tu navegador (usualmente pulsando `F12` y yendo a la pestaña "Consola") y utilizar los siguientes comandos:

- **Borrar todos los datos**: 
  ```javascript
  borrarTodo()
  ```
  *Nota: Esto eliminará todos los equipos, jugadores y partidos de forma permanente.*

- **Editar un partido finalizado**: 
  ```javascript
  editarPartido("game_id")
  ```
  *Sustituye `"game_id"` por el ID real del partido (puedes ver todos los partidos y sus IDs ejecutando `dataManager.getGames()` en la consola).*

## 💾 Datos

Los datos se guardan automáticamente en `localStorage` del navegador.

**Exportar datos:**
1. Consola del navegador (F12)
2. Ejecuta: `console.log(JSON.stringify(localStorage))`
3. Copia el resultado

**Importar datos:**
1. Pega los datos en la consola
2. El formato debe ser JSON válido

## 🛠️ Tecnologías

- HTML5, CSS3, JavaScript (Vanilla)
- Sin dependencias externas
- Funciona 100% offline
- Responsive (móvil, tablet, desktop)

## 📁 Estructura

```
basketball-stats/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos
├── js/
│   ├── app.js          # Aplicación principal
│   ├── data.js         # Gestión de datos
│   ├── teams.js        # Módulo equipos
│   ├── players.js      # Módulo jugadores
│   ├── games.js        # Módulo partidos
│   ├── live.js         # Registro en vivo
│   ├── stats.js        # Estadísticas
│   └── sample-data.js  # Datos de prueba
└── assets/
    └── logo.jpg        # Logo del club
```

## 🎯 Características

✅ Gestión completa de equipos y jugadores  
✅ Subida de fotos de jugadores  
✅ Registro de estadísticas en vivo  
✅ Filtros por equipo  
✅ Estadísticas agregadas por equipo  
✅ Historial detallado de partidos  
✅ Diseño responsive y moderno  

## 📄 Licencia

Uso libre para Baloncesto Arcangel.

## 👥 Soporte

Para preguntas o soporte, contacta al equipo de desarrollo.
