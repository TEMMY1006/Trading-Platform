
import { useState } from "react";

import {
  Navigate,
  Route,
  Routes,
  useLocation
} from "react-router-dom";

// Main customer components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

// Admin components
import AdminLayout from "./admin/AdminLayout";

// Customer pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Markets from "./pages/Markets";
import Trading from "./pages/Trading";
import Portfolio from "./pages/Portfolio";
import Wallet from "./pages/Wallet";
import Transactions from "./pages/Transactions";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminActivity from "./pages/admin/AdminActivity";
import AdminAuditLogs from "./pages/admin/AdminAuditLogs";

// Live Account components
import LiveLayout from "./Live/LiveLayout";

// Live Account pages
import LiveOverview from "./Live/pages/LiveOverview";
import LiveMarkets from "./Live/pages/LiveMarkets";
import LivePortfolio from "./Live/pages/LivePortfolio";
import LiveTransactions from "./Live/pages/LiveTransactions";
import LiveProfile from "./Live/pages/LiveProfile";

import "./layout.css";

// Protect authenticated routes
function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("coinpulseToken");
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const token = sessionStorage.getItem("coinpulseToken");

  return (
    <Routes>

      {/* PUBLIC AUTHENTICATION ROUTES */}

      <Route
        path="/login"
        element={
          token ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/register"
        element={
          token ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register />
          )
        }
      />

      {/* ADMIN DASHBOARD */}

      <Route
        path="/admin"
        element={<AdminLayout />}
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="activity" element={<AdminActivity />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
      </Route>

      {/* LIVE ACCOUNT PREVIEW */}

      <Route
        path="/live"
        element={
          <ProtectedRoute>
            <LiveLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<LiveOverview />} />
        <Route path="markets" element={<LiveMarkets />} />
        <Route path="portfolio" element={<LivePortfolio />} />
        <Route path="transactions" element={<LiveTransactions />} />
        <Route path="profile" element={<LiveProfile />} />
      </Route>

      {/* CUSTOMER DEMO ACCOUNT */}

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <div className="app-shell">

              <Navbar
                searchQuery={searchQuery}
                onSearch={setSearchQuery}
              />

              <div className="app-body">

                <Sidebar />

                <main className="main-content">

                  <div className="demo-notice">
                    <strong>DEMO MODE</strong>

                    <span>
                      Virtual funds only. No real deposits,
                      withdrawals or live trades.
                    </span>
                  </div>

                  <Routes>
                    <Route path="/" element={<Home />} />

                    <Route
                      path="/dashboard"
                      element={<Dashboard />}
                    />

                    <Route
                      path="/markets"
                      element={
                        <Markets
                          searchQuery={searchQuery}
                          onSearch={setSearchQuery}
                        />
                      }
                    />

                    <Route path="/trading" element={<Trading />} />

                    <Route path="/portfolio" element={<Portfolio />} />

                    <Route path="/wallet" element={<Wallet />} />

                    <Route
                      path="/transactions"
                      element={<Transactions />}
                    />

                    <Route path="/profile" element={<Profile />} />

                    <Route
                      path="*"
                      element={
                        <Navigate to="/dashboard" replace />
                      }
                    />
                  </Routes>

                  <Footer />

                </main>
              </div>
            </div>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}
