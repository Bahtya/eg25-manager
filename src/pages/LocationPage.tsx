import { useEffect } from "react";
import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import Grid from "@mui/material/Grid2";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import GpsOffIcon from "@mui/icons-material/GpsOff";
import MapView from "../components/location/MapView";
import { useLocationStore } from "../store/locationStore";

export default function LocationPage() {
  const { location, loading, fetchLocation, enableGps, disableGps } =
    useLocationStore();

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  return (
    <Box p={3}>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h5">GPS Location</Typography>
        <Button
          variant="contained"
          startIcon={location?.enabled ? <GpsOffIcon /> : <GpsFixedIcon />}
          onClick={location?.enabled ? disableGps : enableGps}
          disabled={loading}
        >
          {location?.enabled ? "Disable GPS" : "Enable GPS"}
        </Button>
      </Box>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <MapView location={location} />
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Position</Typography>
              {location ? (
                <>
                  <Detail label="Latitude" value={`${location.latitude.toFixed(6)}°`} />
                  <Detail label="Longitude" value={`${location.longitude.toFixed(6)}°`} />
                  <Detail label="Altitude" value={`${location.altitude.toFixed(1)} m`} />
                  <Detail label="Accuracy" value={`${location.accuracy.toFixed(1)} m`} />
                  <Detail label="Updated" value={new Date(location.timestamp).toLocaleTimeString()} />
                </>
              ) : (
                <Typography color="text.secondary">No GPS fix</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Box display="flex" justifyContent="space-between" py={0.5}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="body2" fontWeight={500}>{value}</Typography>
    </Box>
  );
}
