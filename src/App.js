import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import WelcomeScreen from "./pages/WelcomeScreen";
import LoginScreen from "./pages/LoginScreen";
import CreateAccountScreen from "./pages/CreateAccountScreen";
import AccountSettingsScreen from "./pages/AccountSettingsScreen";

function App() {
  return (
    <BrowserRouter>
      <div className="phone-frame">
        <Routes>
          <Route path="/"                element={<WelcomeScreen />} />
          <Route path="/login"           element={<LoginScreen />} />
          <Route path="/create-account"  element={<CreateAccountScreen />} />
          <Route path="/account-settings" element={<AccountSettingsScreen />} />
          <Route path="*"               element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
