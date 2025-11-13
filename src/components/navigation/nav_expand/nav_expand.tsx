/* eslint-disable @typescript-eslint/no-unused-vars */
import "./nav_expand.scss";
import "../nav_content/nav_content.scss";
import dashboardIcon from "../../../assets/images/dashboardselected.svg";
import liveChartIcon from "../../../assets/images/live_chart_icon.svg";
import WhiteDashIcon from "../../../assets/images/white_dash_icon.svg";
import WhiteSCIcon from "../../../assets/images/white_sc_icon.svg";

import refinery from "../../../assets/images/refinery.svg";
import compare from "../../../assets/images/compare.svg";
import michine from "../../../assets/images/michine_learning.svg";
import feedback from "../../../assets/images/feedback.svg";
import fadingLogo from "../../../assets/images/fading_log.svg";
import logout from "../../../assets/images/logout.svg";
import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

const NavExpand = (props: any) => {
  const { pathname } = useLocation();
  // console.log("Expand Path Name", pathname);
  const [activeItem, setActiveItem] = useState(pathname);
  const navigate = useNavigate();

  useEffect(() => {
    setActiveItem(pathname);
  }, [pathname]);

  const navigatePath = (path: any) => {
    // console.log(path);
    props.navigate(path);
    setActiveItem(path);
  };

  const logoutUser = () => {
    localStorage.clear();
    navigate("auth/login");
  };

  return (
    <>
      <div className="nav-max">
        <ul>
          <li
            className={activeItem === "/dashboard" ? "active" : ""}
            onClick={() => navigatePath("/dashboard")}
          >
            <img
              src={activeItem === "/dashboard" ? WhiteDashIcon : dashboardIcon}
              alt="dashboard"
              style={{ width: "25px" }}
            />
            <span>Dashboard</span>
          </li>

          <li
            className={activeItem === "/superchart" ? "active" : ""}
            onClick={() => navigatePath("/superchart")}
          >
            <img
              src={activeItem === "/superchart" ? WhiteSCIcon : liveChartIcon}
              alt="livechart"
              style={{ width: "25px" }}
            />
            <span>Super Chart</span>
          </li>

          {/* <li>
            <img src={feedback} alt="feedback" />
            <span>User Guide</span>
          </li> */}

          {/* <li>
              <img src={fadingLogo} alt="logo"/>
              <span>
                  About Us
              </span>
          </li> */}

          <li onClick={props.logout}>
            <img src={logout} alt="logout" />
            <span onClick={() => logoutUser()}>Logout</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default NavExpand;
