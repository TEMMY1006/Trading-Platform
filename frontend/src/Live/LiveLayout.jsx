
import { Outlet } from "react-router-dom";

import LiveNavbar from "./components/LiveNavbar";
import LiveSidebar from "./components/LiveSidebar";
import LiveFooter from "./components/LiveFooter";

import "./LiveAccount.css";

export default function LiveLayout() {
  return (
    <div className="live-layout">
      <LiveNavbar />

      <div className="live-body">
        <LiveSidebar />

        <main className="live-main">
          <Outlet />
        </main>
      </div>

      <LiveFooter />
    </div>
  );
}
