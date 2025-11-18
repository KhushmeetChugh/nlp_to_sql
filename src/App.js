import { Routes, Route } from "react-router-dom";
import SelectDB from "./pages/SelectDB";
import AdminLogin from "./pages/AdminLogin";
import ChatPage from "./pages/ChatPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SelectDB />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/chat" element={<ChatPage />} />
    </Routes>
  );
}

export default App;
