import { Box, Typography, LinearProgress } from "@mui/material";
import type { SignalInfo } from "../../api/types";

interface Props {
  signal: SignalInfo | null;
}

function qualityColor(q: number): string {
  if (q >= 70) return "#66bb6a";
  if (q >= 40) return "#ffa726";
  return "#ef5350";
}

export default function SignalMeter({ signal }: Props) {
  const quality = signal?.signal_quality ?? 0;

  return (
    <Box>
      <Typography variant="subtitle2" gutterBottom>
        Signal Quality
      </Typography>
      <Box display="flex" alignItems="center" gap={2}>
        <LinearProgress
          variant="determinate"
          value={quality}
          sx={{
            flex: 1,
            height: 12,
            borderRadius: 6,
            bgcolor: "grey.800",
            "& .MuiLinearProgress-bar": {
              bgcolor: qualityColor(quality),
              borderRadius: 6,
            },
          }}
        />
        <Typography variant="body2" fontWeight={700} minWidth={36} textAlign="right">
          {quality}%
        </Typography>
      </Box>
      {signal && (
        <Box mt={1} display="flex" gap={2} flexWrap="wrap">
          {signal.access_tech && <Chip label={signal.access_tech} />}
          {signal.rssi != null && <Detail label="RSSI" value={`${signal.rssi} dBm`} />}
          {signal.rsrp != null && <Detail label="RSRP" value={`${signal.rsrp} dBm`} />}
          {signal.rsrq != null && <Detail label="RSRQ" value={`${signal.rsrq} dB`} />}
          {signal.snr != null && <Detail label="SNR" value={`${signal.snr} dB`} />}
        </Box>
      )}
    </Box>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <Box
      px={1.5}
      py={0.3}
      borderRadius={1}
      bgcolor="primary.dark"
      sx={{ fontSize: 12, color: "#fff" }}
    >
      {label}
    </Box>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Typography variant="caption" color="text.secondary">
      {label}: {value}
    </Typography>
  );
}
