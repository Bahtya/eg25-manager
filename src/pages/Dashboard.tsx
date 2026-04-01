import { useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import WifiIcon from "@mui/icons-material/Wifi";
import SmsIcon from "@mui/icons-material/Sms";
import { useModem } from "../hooks/useModem";
import { useNetworkStore } from "../store/networkStore";
import { useSmsStore } from "../store/smsStore";
import SignalMeter from "../components/network/SignalMeter";

export default function Dashboard() {
  const { modem, loading } = useModem();
  const { signal, network, connection, fetchAll } = useNetworkStore();
  const { messages, fetchMessages } = useSmsStore();

  useEffect(() => {
    fetchAll();
    fetchMessages();
  }, [fetchAll, fetchMessages]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!modem) {
    return (
      <Box p={3}>
        <Typography variant="h5" gutterBottom>EG25 Manager</Typography>
        <Typography color="text.secondary">
          No modem detected. Please ensure your Quectel EG25-G modem is connected and ModemManager is running.
        </Typography>
      </Box>
    );
  }

  const unread = messages.filter((m) => !m.read).length;

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>Dashboard</Typography>
      <Grid container spacing={2}>
        {/* Modem Info */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Modem</Typography>
              <Grid container spacing={1}>
                <Info label="Manufacturer" value={modem.manufacturer} />
                <Info label="Model" value={modem.model} />
                <Info label="IMEI" value={modem.imei} />
                <Info label="Revision" value={modem.revision} />
                <Info label="Device" value={modem.device} />
                <Grid size={12}>
                  <Chip
                    label={modem.enabled ? "Enabled" : "Disabled"}
                    color={modem.enabled ? "success" : "default"}
                    size="small"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Signal */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Signal</Typography>
              <SignalMeter signal={signal} />
            </CardContent>
          </Card>
        </Grid>

        {/* Network */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <SignalCellularAltIcon color="primary" />
                <Typography variant="h6">Network</Typography>
              </Box>
              {network ? (
                <>
                  <Info label="Operator" value={network.operator_name} />
                  <Info label="Registration" value={network.registration} />
                  <Info label="Access Tech" value={network.access_tech} />
                  {network.roaming && <Chip label="Roaming" color="warning" size="small" />}
                </>
              ) : (
                <Typography color="text.secondary">No network info</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Connection */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <WifiIcon color={connection?.connected ? "success" : "disabled"} />
                <Typography variant="h6">Data</Typography>
              </Box>
              {connection ? (
                <>
                  <Chip
                    label={connection.connected ? "Connected" : "Disconnected"}
                    color={connection.connected ? "success" : "default"}
                    size="small"
                    sx={{ mb: 1 }}
                  />
                  {connection.connected && (
                    <>
                      <Info label="Interface" value={connection.interface_name} />
                      <Info label="IP" value={connection.ip4_address} />
                    </>
                  )}
                </>
              ) : (
                <Typography color="text.secondary">No connection info</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <SmsIcon color="primary" />
                <Typography variant="h6">SMS</Typography>
              </Box>
              <Typography variant="body2">
                {messages.length} messages ({unread} unread)
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <Grid size={6}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="body2" fontWeight={500}>{value || "N/A"}</Typography>
    </Grid>
  );
}
