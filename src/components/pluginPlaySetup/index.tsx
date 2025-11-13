import "./pluginPlaySetup.scss";
import { useEffect, useState } from "react";
import { Button, Typography } from "antd";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
import { cancelCalibrationAPI } from "../../redux/calibrationSlice";
const PluginPlaySetup = () => {
  const { Text } = Typography;

  /* calibration state*/
  const calibrationState = useAppSelector((state) => state.calibration);

  /* calibration cancel state*/
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState<boolean>(false);
  /* calibration dispatch*/
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  // To show progress bar
  const [progress, setProgress] = useState<number>(
    calibrationState?.getData[0]?.percentage || 1
  );
  /* calibration progress set*/
  useEffect(() => {
    setProgress(calibrationState?.getData[0]?.percentage || 1);
  }, [calibrationState]);
  /* cancel calibration */
  const handleCancelRequest = () => {
    setShowCancelConfirmation(true);
  };
  /* handle cancel confirmation calibration */
  const handleCancelConfirmation = (confirmed: boolean) => {
    setShowCancelConfirmation(false);
    if (confirmed) {
      const ocrId = calibrationState?.getData[0]?.ocrID;
      dispatch(
        cancelCalibrationAPI({
          ocrID: ocrId,
          status: "cancel",
        })
      );
    }
  };
  return (
    <div className="inprogress-container">
      <div className="inprogress-main-container">
        <Text className="inprogress-text1">Setting up your gas plant ...</Text>
        <div className="inprogress-progress-bar">
          <Text
            className="inprogress-percent-text"
            style={{ position: "absolute", top: "-20px", right: "0" }}
          >
            {progress}%
          </Text>
          <div
            className="inprogress-progress-bar-fill"
            style={{ width: `${progress}%` }}
          ></div>
          <Text
            className="inprogress-time-left-text"
            style={{ position: "absolute", bottom: "-20px", right: "0" }}
          >
            {(60 - (progress / 100) * 60).toFixed(1)} mins left
          </Text>
          <div className="inprogress-progress-bar-tracker"></div>
        </div>
        <Text className="inprogress-text2">
          Sit back and relax while we add your refinery to our systems
        </Text>
        <Text className="inprogress-text3">
          The process can take up to 24 hours to complete.
        </Text>
        {showCancelConfirmation ? (
          <div className="inprogress-cancel-confirmation">
            <Text className="inprogress-cancel-text">
              Are you sure you want to cancel?
            </Text>
            <div className="inprogress-confirm-buttons">
              <Button
                className="inprogress-confirm-button"
                onClick={() => handleCancelConfirmation(true)}
              >
                <span className="inprogress-confirm-button-txt">Yes</span>{" "}
              </Button>
              <Button
                className="inprogress-confirm-button"
                onClick={() => handleCancelConfirmation(false)}
              >
                <span className="inprogress-confirm-button-txt">No</span>{" "}
              </Button>
            </div>
          </div>
        ) : (
          <Text className="inprogress-text4" onClick={handleCancelRequest}>
            Cancel Request
          </Text>
        )}{" "}
      </div>
    </div>
  );
};
export default PluginPlaySetup;
