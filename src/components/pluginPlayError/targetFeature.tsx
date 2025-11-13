/* eslint-disable @typescript-eslint/no-unused-vars */
import "./pluginPlayError.scss";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
import {
  setManualInputFilesError,
  setManualTargetFilesError,
} from "../../redux/calibrationSlice";
import { useEffect } from "react";
const TargetFeature = () => {
  //get calibration state
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  // get calibration state
  const calibrationState = useAppSelector((state) => state.calibration);

  return (
    <ul className="error-list err-page">
      {calibrationState.manualTargetFilesError.length > 0
        ? calibrationState.manualTargetFilesError.map((err) => (
            <>
              <li key={err.toString()}>{err}</li>
              <hr className="hor-line" />
            </>
          ))
        : calibrationState.autoTargetFilesError.length === 0
        ? ""
        : ""}
      {calibrationState.autoTargetFilesError.length > 0
        ? calibrationState.autoTargetFilesError.map((err) => (
            <>
              <li key={err.toString()}>{err}</li>
              <hr className="hor-line" />
            </>
          ))
        : calibrationState.manualTargetFilesError.length === 0
        ? ""
        : ""}
      {calibrationState.autoTargetFilesError.length === 0 &&
      calibrationState.manualTargetFilesError.length === 0
        ? "No Error"
        : ""}
    </ul>
  );
};
export default TargetFeature;
