import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { EVENT } from "@/lib/event-data";

export default function MapPanel({ className = "h-[360px] w-full md:h-[460px]" }) {
  const center = [EVENT.map.lat, EVENT.map.lng];

  return (
    <MapContainer
      center={center}
      zoom={15}
      scrollWheelZoom={false}
      className={className}
      attributionControl
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        attribution='Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri Korea, Esri (Thailand), NGCC, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, and the GIS User Community'
        maxZoom={19}
        maxNativeZoom={19}
      />
      <CircleMarker
        center={center}
        radius={13}
        pathOptions={{ color: "#171715", weight: 4, fillColor: "#E9B927", fillOpacity: 1 }}
      >
        <Popup>
          <strong>{EVENT.venue}</strong>
          <br />
          {EVENT.address}
        </Popup>
      </CircleMarker>
    </MapContainer>
  );
}
