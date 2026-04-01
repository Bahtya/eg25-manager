import { Box, Typography, List, ListItem } from "@mui/material";

interface Props {
  messages: Array<{ text: string; direction: string; timestamp: string }>;
}

export default function MessageList({ messages }: Props) {
  return (
    <List disablePadding sx={{ flex: 1, overflow: "auto" }}>
      {messages.map((msg, i) => {
        const isInbox = msg.direction === "inbox";
        return (
          <ListItem
            key={i}
            sx={{ justifyContent: isInbox ? "flex-start" : "flex-end" }}
          >
            <Box
              px={2}
              py={1}
              maxWidth="75%"
              sx={{
                bgcolor: isInbox ? "background.paper" : "primary.dark",
                borderRadius: 2,
                color: isInbox ? "text.primary" : "#fff",
              }}
            >
              <Typography variant="body2">{msg.text}</Typography>
              <Typography variant="caption" color={isInbox ? "text.secondary" : "rgba(255,255,255,0.6)"}>
                {new Date(msg.timestamp).toLocaleTimeString()}
              </Typography>
            </Box>
          </ListItem>
        );
      })}
    </List>
  );
}
