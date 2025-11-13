/* eslint-disable @typescript-eslint/no-unused-vars */
import "./pluginPlayManual.scss";
import { useDispatch } from "react-redux";
import React, { useState, useRef } from "react";
import { useAppSelector } from "../../../store/hooks";
import infoIcon from "../../../assets/images/pluginPlay/info.svg";
import fileIcon from "../../../assets/images/pluginPlay/fileIcon.svg";
import { Tooltip as ReactTooltip, Tooltip } from "react-tooltip";
import { Input } from "antd";
import {
  calibrationStates,
  setInputFilesVal,
  setLabSampleTime,
  setSubmitEnabled,
  setTargetFilesVal,
} from "../../../redux/calibrationSlice";
interface Props {
  setInputFiles: (files: File[]) => void;
  setTargetFiles: (files: File[]) => void;
  setType: (type: string) => void;
  setUsername: (username: string) => void;
  typeValue: string;
  usernameValue: string;
}
const PluginPlayManual: React.FC<Props> = ({
  setInputFiles,
  setTargetFiles,
  setType,
  setUsername,
  typeValue,
  usernameValue,
}) => {
  /*Manual fileupload details */
  const [inputFilename, setInputFilename] = useState<any>();
  const [targetFilename, setTargetFilename] = useState<any>();
  let calibrationState = useAppSelector(calibrationStates);

  const dispatch = useDispatch();
  /*Manual fileupload target file changes */
  const handleTargetFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setTargetFilesVal(true));

    dispatch(setSubmitEnabled(true));
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setTargetFilename(files[0].name);
      setTargetFiles(files);
    }
  }; /*Manual fileupload Input file changes */
  const handleInputFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setInputFilesVal(true));

    dispatch(setSubmitEnabled(true));
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setInputFilename(files[0].name);
      setInputFiles(files);
    }
  };
  const inputFile = useRef<HTMLInputElement>(null);
  const targetFile = useRef<HTMLInputElement>(null);
  /*set lab sample time field */
  const [labsampletime, setLabsampletime] = useState("");
  /*onchange handle  lab sample time field */
  const handleSampleTimeChange = (event: any) => {
    const { value } = event.target;
    setLabsampletime(value);
    dispatch(setLabSampleTime(value));
  };
  const handleInputFileChoose = () => {
    if (inputFile?.current) {
      inputFile?.current.click();
    }
  };
  const handleTargetFileChoose = () => {
    if (targetFile?.current) {
      targetFile?.current.click();
    }
  };
  const handleRemoveInputFile = () => {
    setInputFilename(null);
    setInputFiles([]);
    dispatch(setInputFilesVal(false));
    dispatch(setSubmitEnabled(false));
  };
  const handleRemoveTargetFile = () => {
    setTargetFilename(null);
    setTargetFiles([]);
    dispatch(setTargetFilesVal(false));
    dispatch(setSubmitEnabled(false));
  };
  return (
    <>
      <span className="info-file">
        <span className="info-file-guide">
          <b>Let’s get your gas plant started with us,</b>
          &nbsp;please upload your data files below to help our AI models train
          and improve your gas plant’s predictions.
        </span>{" "}
      </span>
      <div className="plugin-files-both">
        <div className="plugin-files-input">
          <div className="plugin-file-upload-input">
            <div className="plugin-file-input">
              <span className="plugin-file-steps">Step 1</span>
              <span className="plugin-file-info">
                Upload the input feature file &nbsp;
                <img src={infoIcon} className="info-icon" alt="info" />
                <div className="popover-box">
                  <div className="popover-header">
                    <img src={infoIcon} alt="small dummy icon" />
                    <h4>Input feature file</h4>
                  </div>
                  <p className="popup-text">
                    To ensure that our models are trained accurately, it is
                    necessary for the input feature file to contain all input
                    tags and training data.{" "}
                  </p>
                </div>
              </span>
              <a
                className="checkFile"
                href={require("../../../assets/calibration/ManualFeatureFile.xlsx")}
                download="ManualInputFile"
              >
                Check sample file &nbsp; &gt;
              </a>
              <div
                className="drag"
                onDragOver={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.add("drag-over");
                  }
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.remove("drag-over");
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.remove("drag-over");
                    const file = e.dataTransfer?.files?.[0];
                    if (file) {
                      const files = Array.from(e.dataTransfer?.files);
                      dispatch(setInputFilesVal(true));

                      dispatch(setSubmitEnabled(true));
                      // const fileObject = new File([file], file.name);
                      setInputFilename(file.name);
                      setInputFiles(files);
                    }
                  }
                }}
                style={{
                  cursor: `${
                    calibrationState.autoInputFilesVal ||
                    calibrationState.autoTargetFilesVal
                      ? "not-allowed"
                      : "pointer"
                  }`,
                }}
              >
                <span className="drag-hdr">Drop files to upload</span>
                <span className="drag-hor">or</span>
                <input
                  id="inputFile"
                  className="file-uploading"
                  type="file"
                  ref={inputFile}
                  style={{ display: "none" }}
                  onChange={handleInputFileChange}
                />
                {!inputFilename && (
                  <button
                    type="button"
                    className="selectFile"
                    onClick={handleInputFileChoose}
                    disabled={
                      !!(
                        (calibrationState.autoInputFilesVal !== undefined &&
                          calibrationState.autoInputFilesVal) ||
                        (calibrationState.autoTargetFilesVal !== undefined &&
                          calibrationState.autoTargetFilesVal)
                      )
                    }
                  >
                    Select File
                  </button>
                )}
                <div className="file-upload-container ">
                  {inputFilename && (
                    <>
                      <button
                        className="file-upload-name"
                        data-tip={inputFilename}
                        data-tooltip-id="file-upload-input"
                        data-tooltip-content={inputFilename}
                      >
                        <img
                          src={fileIcon}
                          alt="fileIcon"
                          style={{ width: "18px", height: "18px" }}
                        />

                        <span className="label1">
                          {inputFilename.length > 10
                            ? inputFilename.substring(0, 10) + "..."
                            : inputFilename}
                        </span>

                        <span
                          className="remove-file"
                          onClick={handleRemoveInputFile}
                        >
                          X
                        </span>
                      </button>
                    </>
                  )}
                </div>
                <Tooltip id="file-upload-input" />
                <span className="drag-val">
                  Maximum upload Excel file size: 1GB
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="plugin-files-target">
          <div className="plugin-file-upload-target">
            <span className="plugin-file-steps">Step 2</span>
            <span className="plugin-file-info">
              Upload the target feature file &nbsp;
              <img src={infoIcon} className="info-icon" alt="info" />
              <div className="popover-box">
                <div className="popover-header">
                  <img src={infoIcon} alt="small dummy icon" />
                  <h4>Target feature file</h4>
                </div>
                <p className="popup-text">
                  It is necessary for the input feature file to include all
                  properties or quality metrics, except the ones being
                  predicted, along with their relevant historical data. Also, it
                  should start from the first line of text where it starts.
                </p>
              </div>
            </span>
            <a
              className="checkFile"
              href={require("../../../assets/calibration/ManualTargetFile.xlsx")}
              download="ManualTargetFile"
            >
              Check sample file &nbsp; &gt;
            </a>
            <div className="plugin-file-target">
              <div
                className="drag"
                onDragOver={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.add("drag-over");
                  }
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.remove("drag-over");
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  if (
                    !calibrationState.autoInputFilesVal &&
                    !calibrationState.autoTargetFilesVal
                  ) {
                    e.currentTarget.classList.remove("drag-over");
                    const file = e.dataTransfer?.files?.[0];
                    const files = Array.from(e.dataTransfer?.files);
                    dispatch(setTargetFilesVal(true));

                    dispatch(setSubmitEnabled(true));
                    if (file) {
                      // const fileObject = new File([file], file.name);
                      setTargetFilename(file.name);
                      setTargetFiles(files);
                    }
                  }
                }}
                style={{
                  cursor: `${
                    calibrationState.autoInputFilesVal ||
                    calibrationState.autoTargetFilesVal
                      ? "not-allowed"
                      : "pointer"
                  }`,
                }}
              >
                <span className="drag-hdr">Drop files to upload</span>
                <span className="drag-hor">or</span>
                <input
                  id="targetFile"
                  className="file-uploading"
                  type="file"
                  ref={targetFile}
                  style={{ display: "none" }}
                  onChange={handleTargetFileChange}
                />
                {!targetFilename && (
                  <button
                    type="button"
                    className="selectFile"
                    onClick={handleTargetFileChoose}
                    disabled={
                      !!(
                        (calibrationState.autoInputFilesVal !== undefined &&
                          calibrationState.autoInputFilesVal) ||
                        (calibrationState.autoTargetFilesVal !== undefined &&
                          calibrationState.autoTargetFilesVal)
                      )
                    }
                  >
                    Select File
                  </button>
                )}
                {/* {targetFilename &&
                 ( <button className="remove-file" onClick={handleRemoveTargetFile}> X </button> )} */}
                {targetFilename && (
                  <>
                    <button
                      className="file-upload-name"
                      data-tip={targetFilename}
                      data-tooltip-id="file-upload-target"
                      data-tooltip-content={targetFilename}
                    >
                      <img
                        src={fileIcon}
                        alt="fileIcon"
                        style={{ width: "18px", height: "18px" }}
                      />
                      <span className="label1">
                        {/* {targetFilename} */}
                        {targetFilename.length > 10
                          ? targetFilename.substring(0, 10) + "..."
                          : targetFilename}
                      </span>

                      <span
                        className="remove-file"
                        onClick={handleRemoveTargetFile}
                      >
                        X
                      </span>
                    </button>
                  </>
                )}
                <Tooltip id="file-upload-target" />

                <span className="drag-val">
                  Maximum upload Excel file size: 1GB
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="info-file">
        <b className="info-file-guide">For guidance, &nbsp;</b>
        please check the information icons and sample files
      </span>
      <div className="calibrationDaterange">
        <div className="calibrationDaterangeContent">
          <span className="plugin-play-step3">Step 3 </span>
          <div className="calibrationDaterangeInputContainer">
            <span className="calibrationDaterangeOpt">
              Please let us know us, How long do lab samples take to get back?
            </span>
            <div className="calibrationStDate">
              <Input
                // suffix="Hrs"
                type="number"
                placeholder="Hours"
                className="calibrationDaterangeStrCal"
                value={
                  calibrationState.labSampleTime
                    ? calibrationState.labSampleTime
                    : ""
                }
                onChange={handleSampleTimeChange}
              />
              {/* (`${calibrationState.labSampleTime}`)+"hrs" */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default PluginPlayManual;
