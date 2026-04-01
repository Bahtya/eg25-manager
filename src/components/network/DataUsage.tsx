import { Box, Typography, Card, CardContent } from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import type { ConnectionStatus } from "../../api/types";

interface Props {
  connection: ConnectionStatus | null;
}

function formatRate(bps: number): string {
  if (bps >= 1_000_000) return `${(bps / 1_000_000).toFixed(1)} Mbps`;
  if (bps >= 1_000) return `${(bps / 1_000).toFixed(1)} Kbps`;
  return `${bps} bps`;
}

export default function DataUsage({ connection }: Props) {
  return (
    <Box display="flex" gap={2}>
      <Card sx={{ flex: 1 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ArrowDownwardIcon color="primary" fontSize="small" />
            <Typography variant="caption" color="text.secondary">Download</Typography>
          </Box>
          <Typography variant="h6">
            {connection ? formatRate(connection.bitrate_rx) : "N/A"}
          </Typography>
        </CardContent>
      </Card>
      <Card sx={{ flex: 1 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ArrowUpwardIcon color="secondary" fontSize="small" />
            <Typography variant="caption" color="text.secondary">Upload</Typography>
          </Box>
          <Typography variant="h6">
            {connection ? formatRate(connection.bitrate_tx) : "N/A"}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
