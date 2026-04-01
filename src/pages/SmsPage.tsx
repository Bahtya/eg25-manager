import { useEffect, useState } from "react";
import { Box, Card, Typography } from "@mui/material";
import { useSmsStore } from "../store/smsStore";
import ThreadList from "../components/sms/ThreadList";
import MessageList from "../components/sms/MessageList";
import ComposeBox from "../components/sms/ComposeBox";

export default function SmsPage() {
  const { threads, fetchMessages, sendSms } = useSmsStore();
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const currentMessages = selectedNumber
    ? threads.get(selectedNumber) ?? []
    : [];

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        SMS Messages
      </Typography>
      <Card sx={{ height: "calc(100vh - 160px)", display: "flex" }}>
        {/* Thread list */}
        <Box
          sx={{
            width: 300,
            borderRight: 1,
            borderColor: "divider",
            overflow: "auto",
          }}
        >
          <ThreadList
            threads={threads}
            selectedNumber={selectedNumber}
            onSelect={setSelectedNumber}
          />
        </Box>

        {/* Message area */}
        <Box flex={1} display="flex" flexDirection="column">
          {selectedNumber ? (
            <>
              <Box p={1.5} borderBottom={1} borderColor="divider">
                <Typography variant="subtitle1" fontWeight={600}>
                  {selectedNumber}
                </Typography>
              </Box>
              <MessageList messages={currentMessages} />
              <ComposeBox onSend={(text) => sendSms(selectedNumber, text)} />
            </>
          ) : (
            <Box
              flex={1}
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Typography color="text.secondary">
                Select a conversation
              </Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  );
}
