import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { AppProvider } from "./context/AppContext.jsx";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { HelmetProvider } from "react-helmet-async";
import AppErrorBoundary from "./components/common/AppErrorBoundary.jsx";


const helmetContext = {};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <HelmetProvider context={helmetContext}>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </HelmetProvider>
      <ToastContainer />
    </AppProvider>
  </React.StrictMode>
);
