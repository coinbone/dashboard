import SidebarItem from "./SidebarItem";
import items from "../../../data/sidebar.json";
import "./SideBar.css";

export default function SideBar({ collapsed }) {
  console.log("path", items.path);
  return (
    <div className="sidebar border-end">
      <div className="logo py-5 px-3">
        <a href="/">
          <img
            src="	https://react-demo.tailadmin.com/images/logo/logo.svg"
            alt=""
          />
        </a>
      </div>
      <h6 className="text-secondary ms-3">{collapsed ? "" : "Menu"}</h6>

      {items.map((item, index) => (
        <SidebarItem key={index} item={item} collapsed={collapsed} />
      ))}
    </div>
  );
}
