/* eslint-disable eqeqeq */
import "./pluginPlayDone.scss";
import { Button, Typography } from "antd";
import doneIcon from "../../assets/images/pluginPlay/done_image.svg";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { ThunkDispatch } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { doneCalibrationAPI } from "../../redux/calibrationSlice";

const PluginPlayDone = () => {
  const { Text } = Typography;
  const navigate = useNavigate();
  const calibrationState = useAppSelector((state) => state.calibration);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

  const handleDone = () => {
    const ocrId = calibrationState?.getData[0]?.ocrID;
    dispatch(
      doneCalibrationAPI({
        ocrID: ocrId,
        status: "new",
      })
    );
    const userDetails = localStorage.getItem("userDetails");

    // Step 2: Parse userToken string into a JavaScript object
    const userDetailsObj = userDetails ? JSON.parse(userDetails) : {};

    // Step 3: Update anyDoneStatus property
    userDetailsObj.anyDoneStatus = 1;

    // Step 4: Stringify the updated object
    const updatedUserToken = JSON.stringify(userDetailsObj);

    // Step 5: Set the updated userToken back to localStorage
    localStorage.setItem("userDetails", updatedUserToken);
    if (userDetailsObj.anyDoneStatus == 1) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="done-container">
      <div className="" />
      <div className="done-main-container">
        <img
          src={doneIcon}
          alt="done"
          style={{ marginLeft: "40%", marginBottom: "8%" }}
        ></img>
        <Text className="done-text1">You’re all set!</Text>
        <Text className="done-text3">
          Your files have been successfully uploaded.
        </Text>
      </div>

      <Button type="primary" onClick={handleDone} className="btn-dash">
        Take me to Dashboard
      </Button>
    </div>
  );
};
export default PluginPlayDone;
