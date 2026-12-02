import { Route, Routes } from "react-router-dom";
import Home from "./routes/home";
import Mailbox from "./routes/Mailbox";
import MenuSetting from "./routes/MenuSetting";

function AppRoutes(props) {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/mailbox" element={<Mailbox />} />
      <Route path="/menu-setting" element={<MenuSetting />} />
    </Routes>
  );
}

export default AppRoutes;
