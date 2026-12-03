import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { EVENT } from "@/lib/event-data";

export default function MapPanel({ className = "h-[360px] w-full md:h-[460px]" }) {
  const center = [EVENT.map.lat, EVENT.map.lng];

  return (
    <MapContainer
      center={center}
      zoom={16}
      scrollWheelZoom={false}
      className={className}
      attributionControl
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        subdomains={["a", "b", "c"]}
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
