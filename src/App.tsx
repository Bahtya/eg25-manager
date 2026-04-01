import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box, Toolbar, CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme/theme";
import AppSidebar from "./components/layout/AppSidebar";
import AppHeader from "./components/layout/AppHeader";
import { useTauriEvents } from "./hooks/useTauriEvents";
import Dashboard from "./pages/Dashboard";
import SmsPage from "./pages/SmsPage";
import CallPage from "./pages/CallPage";
import LocationPage from "./pages/LocationPage";
import DataPage from "./pages/DataPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  useTauriEvents();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box sx={{ display: "flex" }}>
          <AppHeader />
          <AppSidebar />
          <Box component="main" sx={{ flexGrow: 1, minHeight: "100vh" }}>
            <Toolbar variant="dense" />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sms" element={<SmsPage />} />
              <Route path="/calls" element={<CallPage />} />
              <Route path="/location" element={<LocationPage />} />
              <Route path="/data" element={<DataPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </Box>
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  );
}
