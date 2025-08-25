import logo from "./logo.svg";
import "./App.css";
import DashBoard from "./Components/DashBoard/DashBoard";
import "./theme.css";
import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router-dom";
import { DiVim } from "react-icons/di";
import { LanguageProvider } from "./Context/LanguageProvider";
import Ecommerce from "./Pages/DashboardPages/Ecommerce/Ecommerce";
import NavBar from "./Components/NavBar/NavBar";
import SideBar from "./Components/DashBoard Component/SideBar/SideBar";
import Layout from "./Components/Layout/Layout";
import Home from "./Pages/DashboardPages/home";
import Sidebar2 from "./Components/DashBoard Component/SideBar/SideBar2/Sidebar2";
import SideBar3 from "./Components/DashBoard Component/SideBar/SideBar3/SideBar3";
import { createElement, useState } from "react";
import Analytics from "./Pages/DashboardPages/Analytics/Analytics";
import Marketing from "./Pages/DashboardPages/Marketing/Marketing";

function App() {
  const ComponentMap = {
    Ecommerce: Ecommerce,
  };
  const [dynamicRoutes, setDynamicRoutes] = useState([
    { path: "/ecommerce", element: <Ecommerce />, label: "Ecommerce" },
    { path: "/analytics", element: <Analytics />, label: "Analytics" },
  ]);

  const addRoute = (path, label) => {
    setDynamicRoutes((prev) => [
      ...prev,
      {
        path,
        label,
        element: createElement(ComponentMap[label] || <>HEllo</>),
      },
    ]);
  };
  console.log(dynamicRoutes, "Routes");
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SideBar3 addRoute={addRoute} />}>
            <Route index element={<Ecommerce />} />
            <Route path="/ecommerce" element={<Ecommerce />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/marketing" element={<Marketing />} />
           
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
