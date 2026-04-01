import { useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import { useNetworkStore } from "../store/networkStore";
import DataUsage from "../components/network/DataUsage";
import SignalMeter from "../components/network/SignalMeter";

export default function DataPage() {
  const { signal, network, connection, loading, fetchAll, connect, disconnect } =
    useNetworkStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <Box p={3}>
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Data Connection</Typography>
        <Button
          variant="contained"
          startIcon={connection?.connected ? <WifiOffIcon /> : <WifiIcon />}
          onClick={connection?.connected ? disconnect : connect}
          disabled={loading}
          color={connection?.connected ? "error" : "primary"}
        >
          {connection?.connected ? "Disconnect" : "Connect"}
        </Button>
      </Box>

      <Grid container spacing={2}>
        {/* Connection Status */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Status</Typography>
              <Chip
                label={connection?.connected ? "Connected" : "Disconnected"}
                color={connection?.connected ? "success" : "default"}
                sx={{ mb: 2 }}
              />
              {connection?.connected && (
                <>
                  <Detail label="Interface" value={connection.interface_name} />
                  <Detail label="IP Address" value={connection.ip4_address} />
                  <Detail label="Gateway" value={connection.ip4_gateway} />
                  <Detail label="DNS" value={connection.dns.join(", ")} />
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Signal */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Signal</Typography>
              <SignalMeter signal={signal} />
              {network && (
                <Box mt={2}>
                  <Detail label="Operator" value={network.operator_name} />
                  <Detail label="Access Tech" value={network.access_tech} />
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Data Usage */}
        <Grid size={12}>
          <DataUsage connection={connection ?? null} />
        </Grid>
      </Grid>
    </Box>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Box display="flex" justifyContent="space-between" py={0.5}>
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography variant="body2" fontWeight={500}>{value || "N/A"}</Typography>
    </Box>
  );
}
