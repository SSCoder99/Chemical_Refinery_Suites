/* eslint-disable @typescript-eslint/no-unused-vars */
import "./calibrationManual.scss";
import { useSelector } from "react-redux";
import React, { useState, useEffect, useRef } from "react";

interface Props {
  setInputFiles: (files: File[]) => void;
  setTargetFiles: (files: File[]) => void;
  setType: (type: string) => void;
  setUsername: (username: string) => void;
  typeValue: string;
  usernameValue: string;
}

const CalibrationManual: React.FC<Props> = ({
  setInputFiles,
  setTargetFiles,
  setType,
  setUsername,
  typeValue,
  usernameValue,
}) => {
  const [inputFilename, setInputFilename] = useState<any>();

  const [targetFilename, setTargetFilename] = useState<any>();

  const handleTargetFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const fileObjects: File[] = files.map(
        (file) => new File([file], file.name)
      );
      setTargetFilename(files[0].name);

      setTargetFiles(files);
    }
  };

  const handleInputFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const fileObjects: File[] = files.map(
        (file) => new File([file], file.name)
      );
      setInputFilename(files[0].name);

      setInputFiles(files);
    }
  };
  const inputFile = useRef<HTMLInputElement>(null);
  const targetFile = useRef<HTMLInputElement>(null);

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
  const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setType(e.target.value);
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

  return (
    <>
      <div className="retrain-files-both">
        <div className="retrain-files-input">
          <div className="retrain-file-input">
            <span>Upload the input feature file</span>
            <span className="checkFile">Check sample file </span>
          </div>
          <div className="retrain-file-upload-input">
            <div
              className="drag"
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add("drag-over");
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove("drag-over");
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove("drag-over");
                const file = e.dataTransfer?.files?.[0];
                if (file) {
                  const fileObject = new File([file], file.name);
                  setInputFilename(file.name);
                  setInputFiles([fileObject]);
                }
              }}
            >
              <span className="draghdr">Drop files to upload</span>
              <span className="draghor">or</span>
              <input
                id="inputFile"
                type="file"
                ref={inputFile}
                style={{ display: "none" }}
                onChange={handleInputFileChange}
              />
              <button
                type="button"
                className="selectFile"
                onClick={handleInputFileChoose}
              >
                Select File
              </button>
              <span className="draghor">{inputFilename}</span>
              <span className="dragval">
                Maximum upload Excel file size: 1GB
              </span>
            </div>
          </div>
        </div>
        <div className="retrain-files-target">
          <div className="retrain-file-target">
            <span>Upload the target feature file</span>
            <span className="checkFile">Check sample file </span>
          </div>
          <div className="retrain-file-upload-target">
            <div
              className="drag"
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add("drag-over");
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove("drag-over");
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove("drag-over");
                const file = e.dataTransfer?.files?.[0];
                if (file) {
                  const fileObject = new File([file], file.name);
                  setTargetFilename(file.name);
                  setTargetFiles([fileObject]);
                }
              }}
            >
              <span className="draghdr">Drop files to upload</span>
              <span className="draghor">or</span>
              <input
                id="targetFile"
                type="file"
                ref={targetFile}
                style={{ display: "none" }}
                onChange={handleTargetFileChange}
              />
              <button
                type="button"
                className="selectFile"
                onClick={handleTargetFileChoose}
              >
                Select File
              </button>
              <span className="draghor">{targetFilename}</span>
              <span className="dragval">
                Maximum upload Excel file size: 1GB
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CalibrationManual;
