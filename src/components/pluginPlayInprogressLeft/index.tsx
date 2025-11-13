/* eslint-disable @typescript-eslint/no-unused-vars */
import LogoTitle from "../header/logo_title/logo_title";
import "./pluginPlayInprogressLeft.scss";
import { useEffect, useState } from "react";

import { Button, Typography } from "antd";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
const PluginPlayInprogressLeft = () => {
  const { Text } = Typography;
  const userDetail = JSON.parse(localStorage.getItem("userDetails") || "{}");
  const capitalizedUserEmail =
    userDetail.email.charAt(0).toUpperCase() + userDetail.email.slice(1);

  /* calibration state*/
  const calibrationState = useAppSelector((state) => state.calibration);

  /* calibration cancel state*/
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState<boolean>(false);
  /* calibration dispatch*/
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  // To show progress bar
  const [progress, setProgress] = useState<number>(
    calibrationState?.getData[0]?.percentage || 0
  );
  /* calibration progress set*/
  useEffect(() => {
    setProgress(calibrationState?.getData[0]?.percentage || 0);
  }, [calibrationState]);
  return (
    <>
      <LogoTitle />
      <h1 className="title-inprogress">
        <span className="welc">Welcome,</span>
        <span className="u-name-inprogress">
          {capitalizedUserEmail?.split("@")[0]} !
        </span>
      </h1>
      <span className="desc-inprogress">
        We’re getting your gas plant ready.
      </span>

      <div className="inprogress-progress-bar">
        {" "}
        <Text
          className="inprogress-percent-text"
          style={{ left: `${progress}%` }}
        >
          {progress}%
        </Text>{" "}
        <div
          className="inprogress-progress-bar-fill"
          style={{ width: `${progress}%` }}
        ></div>
        <Text className="inprogress-time-left-text">
          {(60 - (60 / 100) * 60).toFixed(1)} mins left
        </Text>
        <div
          className="progress-indicator"
          style={{ left: `${progress}%` }}
        ></div>{" "}
      </div>
    </>
  );
};
export default PluginPlayInprogressLeft;
