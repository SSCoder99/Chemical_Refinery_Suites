/* eslint-disable react-hooks/exhaustive-deps */
import "./pluginPlayError.scss";
import { useAppSelector } from "../../store/hooks";
import {
  setManualInputFilesError,
  setManualTargetFilesError,
} from "../../redux/calibrationSlice";
import { ThunkDispatch } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
const InputFeature = () => {
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  // get calibration state
  const calibrationState = useAppSelector((state) => state.calibration);

  let manualInputFilesError: any = [];
  let manualTargetFilesError: any = [];

  if (calibrationState?.getData?.[0]?.errorList) {
    calibrationState.getData[0].errorList.forEach((errorItem: any) => {
      const fileType = errorItem.fileType;
      const fileName = errorItem.fileName;
      const errorList = errorItem.errorList;

      if (fileType === "input") {
        errorList.forEach((error: string) => {
          const formattedError = `${fileName}:${error}`;
          manualInputFilesError.push(formattedError);
        });
      } else if (fileType === "target") {
        errorList.forEach((error: string) => {
          const formattedError = `${fileName}:${error}`;
          manualTargetFilesError.push(formattedError);
        });
      }
    });
  }

  useEffect(() => {
    // Dispatch the action with the array of formatted errors
    if (manualInputFilesError.length > 0) {
      dispatch(setManualInputFilesError(manualInputFilesError));
    }
    if (manualTargetFilesError.length > 0) {
      dispatch(setManualTargetFilesError(manualTargetFilesError));
    }
  }, []);
  // console.log("Sdsdsd", calibrationState, "dfdf", manualInputFilesError);
  return (
    <ul className="error-list err-page">
      {calibrationState.manualInputFilesError.length > 0
        ? calibrationState.manualInputFilesError.map((err) => (
            <>
              <li key={err.toString()}>{err}</li>
              <hr className="hor-line" />
            </>
          ))
        : calibrationState.autoInputFilesError.length === 0
        ? ""
        : ""}
      {calibrationState.autoInputFilesError.length > 0
        ? calibrationState.autoInputFilesError.map((err) => (
            <>
              <li key={err.toString()}>{err}</li>
              <hr className="hor-line" />
            </>
          ))
        : calibrationState.manualInputFilesError.length === 0
        ? ""
        : ""}
      {calibrationState.autoInputFilesError.length === 0 &&
      calibrationState.manualInputFilesError.length === 0
        ? "No Error"
        : ""}
    </ul>
  );
};
export default InputFeature;
