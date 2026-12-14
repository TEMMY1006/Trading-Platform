
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  CandlestickChart,
  BriefcaseBusiness,
  Wallet,
  ReceiptText,
  UserRound
} from "lucide-react";

const navigation = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard
  },
  {
    title: "Markets",
    path: "/markets",
    icon: ChartNoAxesCombined
  },
  {
    title: "Paper Trading",
    path: "/trading",
    icon: CandlestickChart
  },
  {
    title: "Portfolio",
    path: "/portfolio",
    icon: BriefcaseBusiness
  },
  {
    title: "Demo Wallet",
    path: "/wallet",
    icon: Wallet
  },
  {
    title: "Transactions",
    path: "/transactions",
    icon: ReceiptText
  },
  {
    title: "Profile",
    path: "/profile",
    icon: UserRound
  }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <span className="status-dot"></span>
        <span>Educational Demo</span>
      </div>
    </aside>
  );
}
