import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import CallMadeIcon from "@mui/icons-material/CallMade";
import CallReceivedIcon from "@mui/icons-material/CallReceived";
import CallMissedIcon from "@mui/icons-material/CallMissed";

export interface CallLogEntry {
  number: string;
  type: "outgoing" | "incoming" | "missed";
  timestamp: string;
  duration: number;
}

interface Props {
  entries: CallLogEntry[];
}

const icons = {
  outgoing: <CallMadeIcon color="primary" />,
  incoming: <CallReceivedIcon color="success" />,
  missed: <CallMissedIcon color="error" />,
};

export default function CallLog({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <Typography color="text.secondary" p={2} textAlign="center">
        No call history
      </Typography>
    );
  }

  return (
    <List disablePadding>
      {entries.map((entry, i) => (
        <ListItem key={i}>
          <ListItemIcon>{icons[entry.type]}</ListItemIcon>
          <ListItemText
            primary={entry.number}
            secondary={new Date(entry.timestamp).toLocaleString()}
          />
          {entry.duration > 0 && (
            <Typography variant="caption" color="text.secondary">
              {Math.floor(entry.duration / 60)}:{String(entry.duration % 60).padStart(2, "0")}
            </Typography>
          )}
        </ListItem>
      ))}
    </List>
  );
}
