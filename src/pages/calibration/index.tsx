import "./calibration.scss";
import CalibrationContainer from "../../components/calibration/calibrationContainer";

const Calibration = () => {
  return (
    <>
      <div className="background-container">
        <div className="header-container">
          <span className="header-text">Your model drifting assistant</span>
          <span className="calibration-file">Calibration File</span>
          <span className="header-last">
            Refer to the sample files before attempting to upload
          </span>
        </div>
        <CalibrationContainer />
      </div>
    </>
  );
};

export default Calibration;
