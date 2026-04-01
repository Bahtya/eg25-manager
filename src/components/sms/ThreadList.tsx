import { List, ListItemButton, ListItemText, Typography, Box, Avatar } from "@mui/material";
import SmsIcon from "@mui/icons-material/Sms";
import type { SmsMessage } from "../../api/types";

interface Props {
  threads: Map<string, SmsMessage[]>;
  selectedNumber: string | null;
  onSelect: (number: string) => void;
}

export default function ThreadList({ threads, selectedNumber, onSelect }: Props) {
  const entries = Array.from(threads.entries());

  if (entries.length === 0) {
    return (
      <Box p={2} textAlign="center">
        <Typography color="text.secondary">No messages</Typography>
      </Box>
    );
  }

  return (
    <List disablePadding>
      {entries.map(([number, msgs]) => {
        const last = msgs[msgs.length - 1];
        const unread = msgs.filter((m) => !m.read).length;
        return (
          <ListItemButton
            key={number}
            selected={selectedNumber === number}
            onClick={() => onSelect(number)}
          >
            <Avatar sx={{ mr: 1.5, bgcolor: "primary.dark" }}>
              <SmsIcon fontSize="small" />
            </Avatar>
            <ListItemText
              primary={number}
              secondary={last?.text?.slice(0, 40)}
              primaryTypographyProps={{ fontWeight: selectedNumber === number ? 700 : 400 }}
            />
            {unread > 0 && (
              <Typography variant="caption" color="primary" fontWeight={700}>
                {unread}
              </Typography>
            )}
          </ListItemButton>
        );
      })}
    </List>
  );
}
