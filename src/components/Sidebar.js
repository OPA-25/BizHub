import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logout } from "../utils/logout";
import "./Sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger menu for mobile */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <div className={`sidebar ${open ? "open" : ""}`}>
        <h2 className="sidebar-title">BizHub</h2>
        <p style={{ fontSize: "12px" }}>
  "Central Hub for Business Operations"
</p>

        <ul className="menu">

          {/* Admin-only */}
          {role === "ADMIN" && (
            <li>
              <Link to="/dashboard" onClick={() => setOpen(false)}>
                Dashboard
              </Link>
            </li>
          )}

          {role === "ADMIN" && (
            <li>
              <Link to="/addexpense" onClick={() => setOpen(false)}>
                Expense Entry
              </Link>
            </li>
          )}

          {role === "ADMIN" && (
            <li>
              <Link to="/expensereport" onClick={() => setOpen(false)}>
                Expense Reports
              </Link>
            </li>
          )}

          {/* All roles */}
          <li>
            <Link to="/home" onClick={() => setOpen(false)}>
              Overview
            </Link>
          </li>

          {/* Owner-only */}
          {role === "OWNER" && (
            <li>
              <Link to="/business-portfolio" onClick={() => setOpen(false)}>
                Business Overview
              </Link>
            </li>
          )}

          {role === "OWNER" && (
            <li>
              <Link to="/addexpense" onClick={() => setOpen(false)}>
                Expense Entry
              </Link>
            </li>
          )}

          {role === "OWNER" && (
            <li>
              <Link to="/expensereport" onClick={() => setOpen(false)}>
                Expense Reports
              </Link>
            </li>
          )}

          {/* Inventory */}
          <li>
            <Link to="/inventory" onClick={() => setOpen(false)}>
              Inventory Management
            </Link>
          </li>

          <li>
            <Link to="/shoppage" onClick={() => setOpen(false)}>
              Product Catalog
            </Link>
          </li>

          {/* Billing */}
          <li>
            <Link to="/billingpage" onClick={() => setOpen(false)}>
              Billing & Invoicing
            </Link>
          </li>
        </ul>

        <button className="logout-btn" onClick={() => logout(navigate)}>
          Logout
        </button>
      </div>
    </>
  );
}

export default Sidebar;
