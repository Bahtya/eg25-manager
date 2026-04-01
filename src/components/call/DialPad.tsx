import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import BackspaceIcon from "@mui/icons-material/Backspace";
import PhoneIcon from "@mui/icons-material/Phone";

const KEYS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["*", "0", "#"],
];

interface Props {
  onDial: (number: string) => void;
}

export default function DialPad({ onDial }: Props) {
  const [number, setNumber] = useState("");

  const press = (key: string) => setNumber((n) => n + key);
  const del = () => setNumber((n) => n.slice(0, -1));

  return (
    <Box p={2} maxWidth={300} mx="auto">
      <TextField
        fullWidth
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter number"
        variant="standard"
        inputProps={{ style: { fontSize: 24, textAlign: "center" } }}
        InputProps={{
          endAdornment: (
            <IconButton onClick={del} size="small">
              <BackspaceIcon />
            </IconButton>
          ),
        }}
        sx={{ mb: 2 }}
      />
      <Grid container spacing={1}>
        {KEYS.flat().map((key) => (
          <Grid size={4} key={key}>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => press(key)}
              sx={{ minHeight: 52, fontSize: 20 }}
            >
              {key}
            </Button>
          </Grid>
        ))}
      </Grid>
      <Button
        fullWidth
        variant="contained"
        color="primary"
        startIcon={<PhoneIcon />}
        sx={{ mt: 2, minHeight: 48 }}
        onClick={() => number && onDial(number)}
        disabled={!number}
      >
        <Typography fontWeight={600}>Dial</Typography>
      </Button>
    </Box>
  );
}
