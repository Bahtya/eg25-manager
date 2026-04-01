import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  Divider,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import { sendUssd } from "../api/invoke";

export default function SettingsPage() {
  const [ussdCode, setUssdCode] = useState("");
  const [ussdResponse, setUssdResponse] = useState<string | null>(null);
  const [ussdError, setUssdError] = useState<string | null>(null);
  const [ussdLoading, setUssdLoading] = useState(false);

  const handleUssd = async () => {
    setUssdLoading(true);
    setUssdError(null);
    setUssdResponse(null);
    try {
      const result = await sendUssd(ussdCode);
      setUssdResponse(result.response);
    } catch (e) {
      setUssdError(String(e));
    } finally {
      setUssdLoading(false);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Settings
      </Typography>

      {/* USSD */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <CodeIcon color="primary" />
            <Typography variant="h6">USSD Query</Typography>
          </Box>
          <Box display="flex" gap={1}>
            <TextField
              size="small"
              placeholder="*100#"
              value={ussdCode}
              onChange={(e) => setUssdCode(e.target.value)}
              sx={{ flex: 1 }}
            />
            <Button
              variant="contained"
              onClick={handleUssd}
              disabled={ussdLoading || !ussdCode.trim()}
            >
              Send
            </Button>
          </Box>
          {ussdResponse && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {ussdResponse}
            </Alert>
          )}
          {ussdError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {ussdError}
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>About</Typography>
          <Divider sx={{ mb: 1 }} />
          <Typography variant="body2" color="text.secondary">
            EG25 Manager v1.0.0
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Quectel EG25-G Cellular Modem Manager
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Built with Tauri + React + MUI
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
