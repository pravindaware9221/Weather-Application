import './App.css';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  NavLink
} from "react-router-dom";
import { useState, useEffect } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';

import Home from './pages/Home';

const Layout = () => {
  return (
    <>
      <nav className="navbar">
        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/hourly"
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Hourly
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/weekly"
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Weekly
            </NavLink>
          </li>
        </ul>
      </nav>

      <Outlet />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home defaultView="dashboard" />,
      },
      {
        path: "/hourly",
        element: <Home defaultView="hourly" />,
      },
      {
        path: "/weekly",
        element: <Home defaultView="weekly" />,
      },
    ],
  },
]);

function App() {

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {

    if(darkMode){
      document.body.classList.add("dark-mode");
    }else{
      document.body.classList.remove("dark-mode");
    }

  }, [darkMode]);

  return (
    <div className="App">

      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀" : "🌙"}
      </button>

      <div className="app-routing-wrapper">
        <RouterProvider router={router} />
      </div>

      <SpeedInsights />
    </div>
  );
}

export default App;


