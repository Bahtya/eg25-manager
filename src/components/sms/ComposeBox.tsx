import { useState } from "react";
import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export default function ComposeBox({ onSend, disabled }: Props) {
  const [text, setText] = useState("");

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  };

  return (
    <Box display="flex" gap={1} p={1} borderTop={1} borderColor="divider">
      <TextField
        fullWidth
        size="small"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        disabled={disabled}
        multiline
        maxRows={3}
      />
      <IconButton color="primary" onClick={handleSend} disabled={disabled || !text.trim()}>
        <SendIcon />
      </IconButton>
    </Box>
  );
}
