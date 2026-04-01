import { AppBar, Toolbar, Typography, Chip, Box } from "@mui/material";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import { DRAWER_WIDTH } from "./AppSidebar";
import { useModemStore } from "../../store/modemStore";
import { useNetworkStore } from "../../store/networkStore";

export default function AppHeader() {
  const modem = useModemStore((s) => s.modem);
  const signal = useNetworkStore((s) => s.signal);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{ width: `calc(100% - ${DRAWER_WIDTH}px)`, ml: `${DRAWER_WIDTH}px` }}
    >
      <Toolbar variant="dense" sx={{ gap: 2 }}>
        <Typography variant="body2" sx={{ flex: 1 }} color="inherit">
          {modem ? `${modem.manufacturer} ${modem.model}` : "No modem detected"}
        </Typography>
        {modem && (
          <Chip
            icon={<SignalCellularAltIcon />}
            label={signal ? `${signal.signal_quality}%` : "N/A"}
            size="small"
            variant="outlined"
            sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}
          />
        )}
        {modem && (
          <Chip
            label={modem.imei}
            size="small"
            variant="outlined"
            sx={{ color: "#aaa", borderColor: "rgba(255,255,255,0.2)" }}
          />
        )}
        <Box display="flex" alignItems="center">
          <Box
            width={8}
            height={8}
            borderRadius="50%"
            bgcolor={modem ? "#66bb6a" : "#ef5350"}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
