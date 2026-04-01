import { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LocationInfo } from "../../api/types";

interface Props {
  location: LocationInfo | null;
}

export default function MapView({ location }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    mapInstance.current = L.map(mapRef.current).setView([0, 0], 2);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(mapInstance.current);
  }, []);

  useEffect(() => {
    if (!mapInstance.current || !location) return;
    const { latitude, longitude } = location;
    const latLng = L.latLng(latitude, longitude);

    mapInstance.current.setView(latLng, 15);

    if (markerRef.current) {
      markerRef.current.setLatLng(latLng);
    } else {
      markerRef.current = L.marker(latLng).addTo(mapInstance.current);
    }
  }, [location]);

  if (!location) {
    return (
      <Box display="flex" alignItems="center" justifyContent="center" height={400}>
        <Typography color="text.secondary">GPS not available</Typography>
      </Box>
    );
  }

  return <Box ref={mapRef} sx={{ height: 400, borderRadius: 2 }} />;
}
