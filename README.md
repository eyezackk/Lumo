<p align="center">
  <img src="app/src/main/res/drawable/lumo_logo.png" alt="Lumo logo" width="96">
</p>

<h1 align="center">Lumo</h1>

Lumo is an Android app that helps you estimate how much electricity solar panels on your home would produce, and how much you'd save per year. You register your roof surfaces with their angle and direction, and Lumo gives you detailed estimates based on weather patterns and solar irradiance.

---

## Demo

<p align="center">
  <a href="https://eyezackk.github.io/Lumo/"><b>Website</b></a> ·
  <a href="docs/media/demo.mp4">Full demo video</a>
</p>

<p align="center">
  <img src="docs/media/demo.gif" alt="Lumo demo: onboarding, entering power usage, searching the map and the home screen" width="260">
</p>

## Screens

<p align="center">
  <img src="docs/media/screens-overview.webp" alt="Overview of the Lumo screens: home, statistics, primary home, roof surfaces, settings, map, add roof surface, saved, profile and my power usage" width="700">
</p>

The app UI is in Norwegian. Here's what each screen does:

| Screen | What it does |
| --- | --- |
| **Hjem** (Home) | Your address, current temperature, estimated monthly production, today's hourly price and the yearly estimate |
| **Statistikk** (Statistics) | Yearly savings, expected production for the next 12 months, savings graph, and production vs. consumption |
| **Velg primærbolig** (Primary home) | Pick which of your homes to show on the home screen |
| **Takflater** (Roof surfaces) | Overview of the roof surfaces you've registered for an address |
| **Kart** (Map) | Search for an address or browse the map, in 2D or 3D |
| **Legg til takflate** (Add roof surface) | Enter area, angle and direction (north, south, west, east) |
| **Lagret** (Saved) | Your saved addresses |
| **Profil** (Profile) | Your info, your yearly power usage and settings |
| **Mitt strømforbruk** (My power usage) | Set your consumption per month or per year |
| **Innstillinger** (Settings) | Dark theme toggle |

---

## How to run it

1. Open a terminal and go to the folder where you want the project
2. Copy the project URL from the green "Code" button on the GitHub page
3. Run `git clone <URL>` and wait for the download to finish
4. Open Android Studio and click "Open"
5. Find the folder you cloned the project into and click "Open"
6. Hit the "Run" button to start the app

---

## Permissions and dependencies

- **Internet** (`INTERNET`): to fetch data from the solar calculation APIs, weather data and electricity prices
- **Network state** (`ACCESS_NETWORK_STATE`): to check whether the device is online
- **Location** (`ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`): to find the user's position
- **MapBox**

## Libraries

### **Ktor (v3.1.1)**
HTTP client library for API calls. Ktor talks to every external API, such as PVGIS, Frost and the electricity price APIs. It handles HTTP requests and JSON serialization/deserialization.

### **Jetpack Compose**
Modern UI framework for Android. The whole user interface is built with it, using declarative and reactive UI code.

### **Dagger Hilt (v2.56.1)**
Dependency injection framework that simplifies and standardizes dependency management. Especially useful for injecting repositories and ViewModels across the app.

### **Room Database**
Local database for user data such as favourite addresses, roof surface data and power usage. Data persists even when the app is closed.

### **Kotlin Coroutines**
Asynchronous programming that keeps API calls and database operations non-blocking, so the UI stays responsive while data loads.

### **MapBox (v11.10.2)**
Map service for showing and locating addresses. Used for the map itself and for visualizing addresses.

### **Compose Charts (Ehsan Narmani v0.1.2)**
Charting library for Compose, used for the monthly production and savings graphs.

### **Glide (v4.16.0)**
Image loading and animation library. Used for the animated splash screen and image optimization.

### **Navigation Compose**
Navigation between screens in Compose, with type-safe argument passing and back stack handling.

---

## The website

The project page lives in `site/` (React, Tailwind and Motion) and builds into `docs/`, which GitHub Pages serves.

```bash
cd site
npm install
npm run dev     # local preview
npm run build   # writes ../docs
```
