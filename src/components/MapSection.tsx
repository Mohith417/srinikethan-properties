"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const PIN: [number, number] = [77.5909992, 13.2457778];

const style: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    satellite: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution: "Imagery: Esri, Maxar, Earthstar Geographics",
    },
  },
  layers: [{ id: "satellite", type: "raster", source: "satellite" }],
};

export default function MapSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    let map: maplibregl.Map | null = null;

    // Deferred so React StrictMode's throwaway first mount never builds a map
    // that its cleanup would then tear down while a live map still uses the
    // shared worker.
    const id = window.setTimeout(() => {
      if (!container.current) return;

      map = new maplibregl.Map({
        container: container.current,
        style,
        center: PIN,
        zoom: 16.5,
        maxZoom: 20,
        bearing: -20,
        pitch: 45,
      });

      map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
      map.addControl(new maplibregl.FullscreenControl(), "top-right");
      map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");

      new maplibregl.Marker({ color: "#c9a96a" }).setLngLat(PIN).addTo(map);

      map.on("load", () => {
        map!.addSource("plot", {
          type: "geojson",
          data: window.location.origin + "/data/boundary.geojson",
        });
        map!.addLayer({
          id: "plot-fill",
          type: "fill",
          source: "plot",
          paint: { "fill-color": "#e8c67a", "fill-opacity": 0.22 },
        });
        map!.addLayer({
          id: "plot-glow",
          type: "line",
          source: "plot",
          paint: { "line-color": "#d4af37", "line-width": 20, "line-opacity": 0.3, "line-blur": 10 },
        });
        map!.addLayer({
          id: "plot-line",
          type: "line",
          source: "plot",
          paint: { "line-color": "#f0cf7a", "line-width": 5, "line-blur": 0.6 },
        });
        map!.addSource("road", {
          type: "geojson",
          data: { type: "FeatureCollection", features: [{ type: "Feature", properties: { name: "Road" }, geometry: { type: "LineString", coordinates: [[77.588942, 13.246280], [77.590955, 13.245765]] } }] },
        });
        map!.addLayer({ id: "road-line", type: "line", source: "road", paint: { "line-color": "#000000", "line-width": 6, "line-blur": 1.0 } });
        map!.fitBounds(
          [
            [77.588692, 13.245431],
            [77.590955, 13.246280],
          ],
          { padding: { top: 40, bottom: 130, left: 40, right: 40 }, duration: 0 }
        );
      });

      map.on("error", (e) => console.error("map error", e.error));
    }, 0);

    return () => {
      window.clearTimeout(id);
      map?.remove();
    };
  }, []);

  return (
    <section id="map" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
      <p className="text-xs tracking-[0.45em] text-gold">LOCATION &amp; BOUNDARY</p>
      <h2 className="mt-4 font-serif text-4xl font-light text-ivory md:text-6xl">
        3D view of site
      </h2>
      <p className="mt-5 max-w-xl leading-relaxed text-mist">
        A tilted view of the holding. The gold outline is the owner&apos;s
        boundary reference; the marker shows the GPS point at the road edge.
      </p>

      <div className="hairline mt-10 overflow-hidden border">
        <div ref={container} className="h-[70vh] min-h-[420px] w-full" />
      </div>

      <p className="mt-4 max-w-2xl text-xs leading-relaxed text-mist">
        Satellite view and boundary according to official records.
      </p>
    </section>
  );
}
