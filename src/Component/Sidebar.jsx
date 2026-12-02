import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { iconMap } from "./MenuMap";

function Sidebar(props) {
  const menu = props.menu;
  const [activeMenu, setActiveMenu] = useState("");

  function handleMenuClick(value) {
    setActiveMenu(value);
  }

  return (
    <div className="sidebar">
      <ul className="sidebar-ul">
        {menu.map((value, key) => (
          <div key={key}>
            <Link to={value.path}>
              <li
                id={activeMenu == value.path ? "active" : ""}
                className="sidebar-li"
                onClick={() => handleMenuClick(value.path)}
              >
                <div className="sidebar-icon">{iconMap[value.icon] || "-"}</div>
                <div className="sidebar-title">{value.name} </div>
              </li>
            </Link>
          </div>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
