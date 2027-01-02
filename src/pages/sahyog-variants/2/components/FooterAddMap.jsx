import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const POSITION = [25.617389742183747, 85.14107168069627];
const GOOGLE_MAPS_URL = `https://www.google.com/maps?q=${POSITION[0]},${POSITION[1]}`;

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="width:16px;height:16px;border-radius:50%;background:#f77b10;border:3px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const FooterAddMap = () => {
  const { t } = useLanguage();

  return (
    <div className="mt-3 space-y-1.5">
      <div className="relative z-0 isolate rounded-lg overflow-hidden border border-white/15 h-36 w-full [&_.leaflet-control-zoom_a]:!m-0 [&_.leaflet-control-zoom_a]:!text-[#14344c] [&_.leaflet-control-zoom_a]:!bg-white [&_.leaflet-control-zoom_a]:!w-6 [&_.leaflet-control-zoom_a]:!h-6 [&_.leaflet-control-zoom_a]:!leading-6 [&_.leaflet-control-zoom_a]:!p-0 [&_.leaflet-control-zoom_a]:!flex [&_.leaflet-control-zoom_a]:!items-center [&_.leaflet-control-zoom_a]:!justify-center [&_.leaflet-control-zoom_a]:!no-underline">
        <MapContainer
          center={POSITION}
          zoom={15}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={POSITION} icon={markerIcon}>
            <Popup>
              {t(
                "Sahyog Helpline, Biscomaun Tower, Patna",
                "सहयोग हेल्पलाइन, बिस्कोमान टॉवर, पटना",
              )}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-white transition-colors"
      >
        <ExternalLink className="w-3 h-3" />
        <span>{t("Open in Google Maps", "Google Maps में खोलें")}</span>
      </a>
    </div>
  );
};

export default FooterAddMap;
