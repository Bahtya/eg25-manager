import { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Card,
  Divider,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import DialPad from "../components/call/DialPad";
import ActiveCall from "../components/call/ActiveCall";
import CallLog, { type CallLogEntry } from "../components/call/CallLog";
import * as api from "../api/invoke";
import type { VoiceCall } from "../api/types";

export default function CallPage() {
  const [activeCall, setActiveCall] = useState<VoiceCall | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [calls, setCalls] = useState<VoiceCall[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchCalls = async () => {
    try {
      const list = await api.listCalls();
      setCalls(list);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchCalls();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleDial = async (number: string) => {
    setLoading(true);
    setError(null);
    try {
      const callPath = await api.createCall(number);
      setActiveCall({
        path: callPath,
        number,
        direction: "Outgoing",
        state: "RingingOut",
        duration: null,
        timestamp: new Date().toISOString(),
      });
      setCallDuration(0);
      timerRef.current = setInterval(() => {
        setCallDuration((d) => d + 1);
      }, 1000);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  const handleHangup = async () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (activeCall) {
      try {
        await api.hangupCall(activeCall.path);
      } catch {
        // ignore
      }
    }
    setActiveCall(null);
    setCallDuration(0);
    fetchCalls();
  };

  const logEntries: CallLogEntry[] = calls.map((c) => ({
    number: c.number,
    type: c.direction === "Incoming"
      ? "incoming"
      : c.state === "Terminated"
        ? "missed"
        : "outgoing",
    timestamp: c.timestamp,
    duration: c.duration ?? 0,
  }));

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Phone
      </Typography>
      <Box display="flex" gap={3} flexWrap="wrap">
        <Card sx={{ flex: "0 0 auto" }}>
          {loading ? (
            <Box p={4} display="flex" justifyContent="center">
              <CircularProgress />
            </Box>
          ) : activeCall ? (
            <ActiveCall
              number={activeCall.number}
              duration={callDuration}
              onHangup={handleHangup}
            />
          ) : (
            <DialPad onDial={handleDial} />
          )}
        </Card>
        <Card sx={{ flex: 1, minWidth: 300 }}>
          <Typography variant="h6" p={2}>Call History</Typography>
          <Divider />
          <CallLog entries={logEntries} />
        </Card>
      </Box>
      <Snackbar
        open={!!error}
        autoHideDuration={5000}
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
