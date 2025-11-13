/* eslint-disable @typescript-eslint/no-unused-vars */
import "./nav_content.scss";
import dashboardIcon from "../../../assets/images/dashboardselected.svg";
import liveChartIcon from "../../../assets/images/live_chart_icon.svg";
import WhiteDashIcon from "../../../assets/images/white_dash_icon.svg";
import WhiteSCIcon from "../../../assets/images/white_sc_icon.svg";
import compare from "../../../assets/images/compare.svg";
import feedback from "../../../assets/images/feedback.svg";
import fadingLogo from "../../../assets/images/fading_log.svg";
import logout from "../../../assets/images/logout.svg";
import useWindowDimensions from "../../../utils/resize";
import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

const NavContent = (props: any) => {
  const { pathname } = useLocation();
  // console.log("pathname", pathname);

  const { height } = useWindowDimensions();
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState(pathname);

  // console.log(height);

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
    setActiveItem("");
  };
  return (
    <>
      <div className="nav-min" style={{ height: height }}>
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
            <div className="tooltip">Dashboard</div>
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
            <div className="tooltip">Super Chart</div>
          </li>

          {/* <li>
            <img src={feedback} alt="feedback" />
            <div className="tooltip">Feedback</div>
          </li> */}

          <li onClick={props.logout}>
            <img src={logout} alt="logout" style={{ width: "25px" }} />
            <div className="tooltip" onClick={() => logoutUser()}>
              Logout
            </div>
          </li>

          {/* 
          <li className={activeItem === "./dashboard" ? "active" : ""} onClick={() => navigatePath("./dashboard")}>
          <img src={dashboardIcon} alt="dashboard" />
          <div className="tooltip">Dashboard</div>
        </li>

        <li className={activeItem === "./superchart" ? "active" : ""} onClick={() => navigatePath("./superchart")}>
          <img src={liveChartIcon} alt="livechart" />
          <div className="tooltip">Super Chart</div>
        </li>

        <li className={activeItem === "./feedback" ? "active" : ""} onClick={() => navigatePath("./feedback")}>
          <img src={feedback} alt="feedback" />
          <div className="tooltip">User Guide</div>
        </li>

        <li onClick={logoutUser}>
          <img src={logout} alt="logout" />
          <div className="tooltip">Logout</div>
        </li> */}
        </ul>
      </div>
    </>
  );
};

export default NavContent;
