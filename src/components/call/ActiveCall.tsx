import { Typography, IconButton, Paper } from "@mui/material";
import CallEndIcon from "@mui/icons-material/CallEnd";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";

interface Props {
  number: string;
  duration: number;
  onHangup: () => void;
}

export default function ActiveCall({ number, duration, onHangup }: Props) {
  const mins = Math.floor(duration / 60);
  const secs = duration % 60;
  const display = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  return (
    <Paper sx={{ p: 3, textAlign: "center" }}>
      <PhoneInTalkIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
      <Typography variant="h6">{number}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {display}
      </Typography>
      <IconButton
        onClick={onHangup}
        sx={{
          bgcolor: "error.main",
          color: "#fff",
          "&:hover": { bgcolor: "error.dark" },
          p: 2,
        }}
      >
        <CallEndIcon fontSize="large" />
      </IconButton>
    </Paper>
  );
}
