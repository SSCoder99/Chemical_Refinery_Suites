/* eslint-disable @typescript-eslint/no-unused-vars */
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../pages/login/login";
import Auth from "../authentication/auth";
import App from "../App";
import ProtectedRoute from "./protectedRoute";
import ProtectedAdminRoute from "./protectedAdminRoute";

import Archives from "../pages/archives";
import Calibration from "../pages/calibration";
import PluginPlay from "../pages/pluginPlay";
import Inprogress from "../pages/inprogress";
import DashBoard from "../pages/dashboard";
import SuperChart from "../pages/superChart";
const RoutesComp = () => {
  return (
    <>
      <BrowserRouter basename={"/"}>
        <Routes>
          <Route path="/auth" element={<Auth />}>
            <Route path="login" element={<Login />} />
          </Route>
          <Route path="/" element={<App />}>
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashBoard />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="/" element={<App />}>
            <Route
              path="/calibration"
              element={
                <ProtectedRoute>
                  <Calibration />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="/" element={<App />}>
            <Route
              path="/superchart"
              element={
                <ProtectedRoute>
                  <SuperChart />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* <Route path="/dashboard" element={<DashBoard />} /> */}
          <Route path="/" element={<Auth />}>
            <Route
              path="/pluginPlay"
              element={
                <ProtectedAdminRoute>
                  <PluginPlay />
                </ProtectedAdminRoute>
              }
            />
          </Route>

          <Route path="/" element={<Auth />}>
            <Route
              path="/inprogress"
              element={
                <ProtectedAdminRoute>
                  <Inprogress />
                </ProtectedAdminRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default RoutesComp;
