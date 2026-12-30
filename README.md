<div align="center">
  
# Pretty Little Diorama

The whole world as a pretty cute tiny diorama model.

**Live Link:** https://datsvarun.github.io/pretty-little-diorama/

[![Kharghar, Mumbai, Satara, Innsbruck and Bengaluru as animated isometric dioramas](diorama.gif)](https://datsvarun.github.io/pretty-little-diorama/)

This started as a fun cartography project: prints for the office wall. Then it turned into a live, cute little diorama kinda thing. Now it works for the entire world.

Search for a place and it builds itself: terrain, buildings, streets, flyovers, metros. Then the traffic starts moving.

## Jump in

| Place | What to look for |
| --- | --- |
| [Kharghar, Navi Mumbai](https://datsvarun.github.io/pretty-little-diorama/#19.0425/73.0718/300) | The metro viaduct, and trains stopping at stations |
| [Kalanagar, Mumbai](https://datsvarun.github.io/pretty-little-diorama/#19.0540/72.8480/520) | Flyovers curling over the Mithi river |
| [Silk Board, Bengaluru](https://datsvarun.github.io/pretty-little-diorama/#12.9172/77.6229/480) | The famous junction, minus the honking |
| [Satara wind farm](https://datsvarun.github.io/pretty-little-diorama/#17.5210/73.8540/1100) | Turbines on a contoured plateau |

There may also be a button in there you should definitely not press.

## Run it yourself

It is one HTML file. Download and open in a browser. Save as a PNG, PDF, make any place your wallpaper. Maybe find a way to make it your live wallpaper.

```bash
git clone https://github.com/datsvarun/pretty-little-diorama.git
```

Open `index.html` in a recent desktop browser. You need an internet connection for the map data. If it runs slowly, choose **Low** fidelity under ***i***.

Built with [three.js](https://threejs.org/), [pbf](https://github.com/mapbox/pbf), [vector-tile](https://github.com/mapbox/vector-tile-js) and [earcut](https://github.com/mapbox/earcut).

## Where the data comes from

| Data | Source |
| --- | --- |
| Streets, water, land use, buildings | © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, through [OpenFreeMap](https://openfreemap.org/) and [OpenMapTiles](https://openmaptiles.org/) |
| Terrain | [Mapterhorn](https://mapterhorn.com/attribution/) |
| Extra buildings and land use in India | Google Open Buildings, AMRUT and Bhuvan, through [Indian Open Maps](https://indianopenmaps.com/) |
| Power lines and wind turbines | OpenStreetMap, through [Overpass](https://overpass-api.de/) |
| Place search and names | [Nominatim](https://nominatim.openstreetmap.org/) |
| Weather | [Open-Meteo](https://open-meteo.com/) |

These are free, shared services run by generous people. Your browser contacts them directly, so please be gentle. Power lines go missing now and then when Overpass is busy.

## Before you take it too seriously

- Traffic, trains, people, street lamps and signals are simulated, not live.
- Many building heights are estimates, and bridge heights are typical values.
- The road and railway tool makes concept geometry. It is not a structural design.

## Licence

The code is under the [MIT License](https://github.com/datsvarun/pretty-little-diorama/blob/main/LICENSE). Use it, change it, ship it. Just keep the copyright notice.

That covers this project's own code only. The map data, the libraries and the built-in [Open Sans](https://fonts.google.com/specimen/Open+Sans) font (SIL Open Font License) keep their own licences, so keep the credits on the map.

## Credits

Made by Varun. Most credit goes to Claude. I'm just a meatbag giving directions.

Found somewhere that looks great, or hilariously wrong? [Open an issue](https://github.com/datsvarun/pretty-little-diorama/issues) with the link.
