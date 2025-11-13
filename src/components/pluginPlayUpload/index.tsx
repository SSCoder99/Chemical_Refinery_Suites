/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import "./pluginPlayUpload.scss";
import { RootState } from "../../store/store";
import { Button, Modal } from "antd";
import Dot1 from "../../assets/images/pluginPlay/dot1.svg";
import Dot2 from "../../assets/images/pluginPlay/dot2.svg";
import Dot3 from "../../assets/images/pluginPlay/dot3.svg";
import PluginPlayContainer from "./pluginPlayContainer";
import PluginPlaySetup from "../pluginPlaySetup";
import { useState, useRef, useEffect } from "react";
import {
  submitCalibration,
  setInputFiles,
  setProducts,
  setTargetFiles,
  setType,
  setUsername,
  validateFile,
  setManualInputFilesError,
  setManualTargetFilesError,
  submitCalibrationAPI,
  fetchCalibrationDetails,
  setGetDataPer,
  setGetDataTimeLeft,
  setAutoTargetFilesError,
  setAutoInputFilesError,
  setAutoTargetFiles,
  setAutoInputFiles,
  setGetDataStatus,
  setSubmitEnabled,
} from "../../redux/calibrationSlice";
import { useAppSelector } from "../../store/hooks";
import productsData from "../../shared/products.json";
import { useDispatch, useSelector } from "react-redux";
import { ThunkDispatch, unwrapResult } from "@reduxjs/toolkit";
import React from "react";
import PluginPlayError from "../pluginPlayError";
import socket from "../../shared/WebSocket";
import PluginPlayDone from "../pluginPlayDone";
import * as XLSX from "xlsx";
import Inprogress from "../../pages/inprogress";
import { useNavigate } from "react-router-dom";
import { LeftOutlined } from "@ant-design/icons";
import { AxiosError } from "axios";
import cancelIcon from "../../assets/images/pluginPlay/cancel.png";
import warnIcon from "../../assets/images/pluginPlay/warn.png";
import closeIcon from "../../assets/images/closeIcon.svg";
import loaderIcon from "../../assets/images/pluginPlay/loader.gif";

const PluginPlayUpload = () => {
  const [activeItem, setActiveItem] = useState("./");
  /* current page setup in calibration */
  const [currentPage, setCurrentPage] = useState(1);
  /* product details in calibration */
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  /* manual input file in calibration */
  const [mInputFiles, setSelectedMInputFiles] = useState<any>([]);
  /* manual target file in calibration */
  const [mTargetFiles, setSelectedMTargetFiles] = useState<any>([]);
  /* auto input file in calibration */
  const [aInputFiles, setSelectedAInputFiles] = useState<any>([]);
  /* auto target file in calibration */
  const [aTargetFiles, setSelectedATargetFiles] = useState<any>([]);
  /* file upload type-manual or auto in calibration */
  const [type, setSelectedType] = useState<string>("type");
  const [username, setSelectedUsername] = useState<string>("username");
  const dispatch = useDispatch();
  /* calibration state */
  const calibrationState = useAppSelector((state) => state.calibration);
  /* calibration state error*/
  const errorClr = useSelector((state: RootState) => state.calibration.error);
  /* dispatch calibration state */
  const dispatchs = useDispatch<ThunkDispatch<any, any, any>>();
  /* update calibration state */
  const [updatedFileData, setUpdatedFileData] = useState(null);

  /* socket IO to fetch calibration details */
  useEffect(() => {
    socket.on("CalibrationfileDataUpdated", (updatedFileData) => {
      setUpdatedFileData(updatedFileData);
      if (
        updatedFileData.refinery === calibrationState.getData[0].refinery &&
        updatedFileData.username === calibrationState.getData[0].username
      ) {
        dispatch(setGetDataStatus(updatedFileData.status));
        dispatch(setGetDataTimeLeft(updatedFileData.timeLeft));
        dispatch(setGetDataPer(updatedFileData?.percentage));
      }
    });
    return () => {
      socket.off("CalibrationfileDataUpdated");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calibrationState]);
  /* fetch calibration state */
  useEffect(() => {
    fetchCalibrationDetails();

    const fetchData = async () => {
      await dispatchs(fetchCalibrationDetails());
    };

    // call the function
    fetchData()
      // make sure to catch any error
      .catch(console.error);
  }, []);

  // useEffect(() => {
  //  dispatchs(fetchCalibrationDetails());
  // }, [dispatchs]);

  /* set dynamic height of fileupload container level */
  // const [fourthDivHeight, setFourthDivHeight] = useState(0);
  const fourthDivRef = useRef<HTMLDivElement>(null);
  const secondDivRef = useRef<HTMLDivElement>(null);
  const thirdDivRef = useRef<HTMLDivElement>(null);
  const mainDivRef = useRef<HTMLDivElement>(null);
  const firstDivRef = useRef<HTMLDivElement>(null);
  const [bothErrorClr, setErrorClr] = useState<string | null>(null);
  const [calibrationStateLocal, setCalibrationStateLocal] = useState<any>();
  const [isVisible, setIVisible] = useState(false);
  const [apiErrorClr, setApiErrorClr] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState<string | null>(null);

  let pluginPlay = React.useRef(calibrationStateLocal);
  let navigate = useNavigate();
  interface ConvertedRow {
    ProductTag: string;
    TargetProperty: string;
    ProductName: string;
    ModelName: string;
  }
  interface ConvertedData {
    [key: string]: ConvertedRow[];
  }
  /* set calibration details in ref */
  useEffect(() => {
    pluginPlay.current = calibrationStateLocal;
  }, [calibrationStateLocal]);
  /* set calibration error details */
  useEffect(() => {
    setErrorClr(errorClr);
  }, [errorClr]);
  /* redirect calibration */
  const redirectToUpload = (result: any) => {
    if (calibrationState?.getData[0]?.status) {
      dispatch(setGetDataStatus("errorUpdate"));
    }
    dispatch(setSubmitEnabled(false));
    setCurrentPage(1);
  };
  /* calibration status check  details */
  useEffect(() => {
    if (calibrationState.getData[0]) {
      if (
        calibrationState.getData[0].status === "inprogress" &&
        !calibrationState.submitEnabled
      ) {
        setCurrentPage(2);
        navigate("/inprogress");
      } else if (
        calibrationState.getData[0].status === "error" &&
        !calibrationState.submitEnabled
      ) {
        setCurrentPage(3);
      } else if (
        calibrationState.getData[0].status === "done" &&
        !calibrationState.submitEnabled
      ) {
        setCurrentPage(4);
      } else if (
        calibrationState.getData[0].status === "cancel" &&
        !calibrationState.submitEnabled
      ) {
        setCurrentPage(1);
      } else {
      }
    }
  }, [calibrationState]);
  /* upload/create calibration details */

  async function StartCalibration(): Promise<void> {
    try {
      setIVisible(true);

      dispatch(setAutoTargetFilesError([]));
      dispatch(setAutoInputFilesError([]));
      dispatch(setManualTargetFilesError([]));
      dispatch(setManualInputFilesError([]));
      const newCalibrationState = await dispatchs(submitCalibration(null));
      setCalibrationStateLocal(newCalibrationState);
      // console.log(mInputFiles[0]);
      const inputValidationError = await validateFile(mInputFiles[0]);
      const targetValidationError = await validateFile(mTargetFiles[0]);
      const inputAValidationError = await validateFile(aInputFiles[0]);
      const targetAValidationError = await validateFile(aTargetFiles[0]);
      var productDetails: any[] = [];
      if (
        inputValidationError ||
        targetValidationError ||
        inputAValidationError ||
        targetAValidationError
      ) {
        let validationErrors = [];
        if (inputValidationError) {
          let mInputErr: string[] = [];
          let err = inputValidationError?.split("<*>").filter(Boolean);
          err?.forEach(function (obj) {
            mInputErr.push(obj);
          });
          dispatch(setManualInputFilesError(mInputErr));
          validationErrors.push(inputValidationError);
        }
        if (targetValidationError) {
          let mTrgetErr: string[] = [];
          let err = targetValidationError?.split("<*>").filter(Boolean);
          err?.forEach(function (obj) {
            mTrgetErr.push(obj);
          });
          dispatch(setManualTargetFilesError(mTrgetErr));
          validationErrors.push(targetValidationError);
        }
        if (inputAValidationError) {
          let aInputErr: string[] = [];
          let err = inputAValidationError?.split("<*>").filter(Boolean);
          err?.forEach(function (obj) {
            aInputErr.push(obj);
          });
          dispatch(setAutoInputFilesError(aInputErr));
          validationErrors.push(inputAValidationError);
        }
        if (targetAValidationError) {
          let aTrgetErr: string[] = [];
          let err = targetAValidationError?.split("<*>").filter(Boolean);
          err?.forEach(function (obj) {
            aTrgetErr.push(obj);
          });
          dispatch(setAutoTargetFilesError(aTrgetErr));
          validationErrors.push(targetAValidationError);
        }
        const newCalibrationStateerr = await dispatchs(
          submitCalibration(validationErrors.join("-"))
        );
        setCalibrationStateLocal(newCalibrationStateerr);
        setCurrentPage(3);
        setIVisible(false);
        return;
      } else {
        const promises: Promise<void>[] = [];
        if (mTargetFiles[0] instanceof File) {
          const targetFilesreader = new FileReader();
          targetFilesreader.readAsDataURL(mTargetFiles[0]);
          const targetFilePromise = new Promise<void>((resolve) => {
            targetFilesreader.onload = async () => {
              const sheetData = await loadMetaDataSheetData(mTargetFiles[0]);
              const productData = await extractProductDataFromMetadataSheet(
                sheetData,
                "ManualTargetFile"
              );
              productDetails = [...productDetails, productData];
              const base64Stringtarget = targetFilesreader.result as string;
              dispatch(
                setTargetFiles([
                  {
                    name: mTargetFiles[0].name,
                    type: mTargetFiles[0].type,
                    content: base64Stringtarget,
                  },
                ])
              );
              resolve();
            };
          });
          promises.push(targetFilePromise);
        }
        if (mInputFiles[0]) {
          const inputFilesreader = new FileReader();
          inputFilesreader.readAsDataURL(mInputFiles[0]);
          const inputFilePromise = new Promise<void>((resolve) => {
            inputFilesreader.onload = async () => {
              const sheetData = await loadMetaDataSheetData(mTargetFiles[0]);
              const productData = await extractProductDataFromMetadataSheet(
                sheetData,
                "ManualInputFile"
              );
              productDetails = [...productDetails, productData];
              const base64Stringinput = inputFilesreader.result as string;
              dispatch(
                setInputFiles([
                  {
                    name: mInputFiles[0].name,
                    type: mInputFiles[0].type,
                    content: base64Stringinput,
                  },
                ])
              );
              resolve();
            };
          });
          promises.push(inputFilePromise);
        }
        if (aTargetFiles[0]) {
          const targetAFilesreader = new FileReader();
          targetAFilesreader.readAsDataURL(aTargetFiles[0]);
          const targetAFilePromise = new Promise<void>((resolve) => {
            targetAFilesreader.onload = () => {
              const base64Stringtarget = targetAFilesreader.result as string;
              dispatch(
                setAutoInputFiles([
                  {
                    name: aTargetFiles[0].name,
                    type: aTargetFiles[0].type,
                    content: base64Stringtarget,
                  },
                ])
              );
              resolve();
            };
          });
          promises.push(targetAFilePromise);
        }
        if (aInputFiles[0]) {
          const inputAFilesreader = new FileReader();
          inputAFilesreader.readAsDataURL(aInputFiles[0]);
          const inputAFilePromise = new Promise<void>((resolve) => {
            inputAFilesreader.onload = () => {
              const base64Stringinput = inputAFilesreader.result as string;
              dispatch(
                setAutoTargetFiles([
                  {
                    name: aInputFiles[0].name,
                    type: aInputFiles[0].type,
                    content: base64Stringinput,
                  },
                ])
              );
              resolve();
            };
          });
          promises.push(inputAFilePromise);
        }
        await Promise.all(promises);

        dispatch(setProducts(productDetails));
        dispatch(setType(type));
        dispatch(setUsername(username));
        let valueLocalStg = JSON.parse(
          localStorage.getItem("userDetails") || "{}"
        );
        // console.log(
        //   calibrationState.getData[0],
        //   calibrationState.status,
        //   calibrationState
        // );
        /* convert calibration details into formdata */ const formData =
          new FormData();
        formData.append("products", JSON.stringify(productDetails));
        formData.append("fileType", type);
        formData.append("username", "admin");
        formData.append("location", valueLocalStg.location._id);
        formData.append("mInputFile", mInputFiles[0]);
        formData.append("mTargetFile", mTargetFiles[0]);
        formData.append("aInputFile", aInputFiles[0]);
        formData.append("aTargetFile", aTargetFiles[0]);
        formData.append("aInputFile", "");
        formData.append("aTargetFile", "");
        formData.append("status", "inprogress");
        formData.append("role", "admin");
        formData.append(
          "updateId",
          calibrationState.getData[0] &&
            calibrationState.getData[0].status == "errorUpdate"
            ? calibrationState.getData[0]._id
            : ""
        );

        formData.append(
          "labSampleTime",
          calibrationState.labSampleTime ? calibrationState.labSampleTime : "0"
        );
        // console.log("formData", formData, valueLocalStg.location._id);
        await uploadCalibration(formData);
      }
    } catch (error) {}
  }

  const uploadCalibration = async (formData: any) => {
    try {
      /* pass pluginplay details into api */
      const action = await dispatchs(submitCalibrationAPI(formData));
      const result = unwrapResult(action); // Extract the result of the asynchronous action
      handleResult(result); // Call a separate function to handle the result
    } catch (error) {
      setIVisible(true);

      setApiErrorClr((error as AxiosError).message);
      if (
        (error as AxiosError).message &&
        (error as AxiosError).message === "Request failed with status code 409"
      ) {
        // Display an alert message for status code 409 (Conflict)
        // setApiErrorClr((error as AxiosError).message)
        setApiErrorClr(
          "Model already exists for the given product and location."
        );
      } else if (
        (error as AxiosError).message &&
        (error as AxiosError).message === "Request failed with status code 500"
      ) {
        setApiErrorClr("Internal Serval Error Please try after sometime");
      } else {
        // Handle other possible errors here
        console.error("Error while submitting calibration:", error);
      }
    }
  };
  const handleResult = (result: any) => {
    setCurrentPage(currentPage + 1);
    navigate("/inprogress");
  };

  const convertDataToJson = (
    data: any[][],
    manualTargetFile: string
  ): ConvertedData => {
    const convertedData: ConvertedData = { [manualTargetFile]: [] };
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const productTag = row[0];
      const targetProperty = row[1];
      const productName = row[2];
      const modelName = row[3];
      if (productTag && targetProperty && productName) {
        const convertedRow: ConvertedRow = {
          ProductTag: productTag,
          TargetProperty: targetProperty,
          ProductName: productName,
          ModelName: modelName,
        };
        convertedData[manualTargetFile].push(convertedRow);
      }
    }
    return convertedData;
  };
  const extractProductDataFromMetadataSheet = async (
    sheetData: any[][],
    manualTargetFile: string
  ): Promise<ConvertedData> => {
    const products: ConvertedData = convertDataToJson(
      sheetData,
      manualTargetFile
    );
    return products;
  };

  const logoutPPUser = () => {
    localStorage.clear();
    navigate("../auth/login");
    setActiveItem("");
  };

  function loadMetaDataSheetData(file: any): Promise<any[]> {
    const reader = new FileReader();

    return new Promise((resolve, reject) => {
      reader.onload = (e: any) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = "Metadata";
        const sheet = workbook.Sheets[sheetName];
        const sheetData = XLSX.utils.sheet_to_json(sheet, {
          header: 1,
          raw: false,
        });

        resolve(sheetData);
      };

      reader.readAsArrayBuffer(file);
    });
  }

  const handleTakeMeBackConfirmation = (confirmed: boolean) => {
    // navigate('/pluginPlay');
    if (confirmed) {
      setApiErrorClr(null);
      // Close the modal
      setIVisible(false);
      // Navigate back to '/pluginPlay'
      navigate("/pluginPlay", { replace: true });
      // Refresh the page
      // window.location.reload();
    }
  };
  useEffect(() => {
    // console.log(currentPage);
    if (isVisible && currentPage == 1) {
      // Show step 1: "Uploading..."
      setLoadingMsg(" File validating...");
      setTimeout(() => {
        // After 1 second, show step 2: "File training..."
        setLoadingMsg(" File Uploading to OCI...");
        setTimeout(() => {
          // After another 1 second, show step 3: "Finalizing..."
          setLoadingMsg("File transfering to AI...");

          setTimeout(() => {
            // After another 1 second, show step 3: "Finalizing..."
            setLoadingMsg("Updating in DB...");

            setTimeout(() => {
              // After another 1 second, show step 3: "Finalizing..."
              setLoadingMsg("Finalizing...");
            }, 9000);
          }, 9000);
        }, 9000);
      }, 9000);
    } else {
      setIVisible(false);
    }
  }, [isVisible]);

  return (
    <div className="example-container" data-testid="example-container">
      <Modal
        visible={isVisible}
        footer={null}
        width={527}
        centered
        className="custom-modal"
      >
        {" "}
        <div className="modal-header"> </div>{" "}
        <div className="modal-body">
          {" "}
          <img
            src={apiErrorClr == null ? loaderIcon : cancelIcon}
            alt="Warn Icon"
            width="34"
            height="34"
            className="close-icon"
          />
          <p className="modal-text">
            {apiErrorClr == null ? loadingMsg : apiErrorClr}
          </p>{" "}
          <div className="modal-buttons">
            {" "}
            <button
              className="modal-button-yes"
              onClick={() => handleTakeMeBackConfirmation(true)}
            >
              {" "}
              Take Me Back{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </Modal>

      <div className="first-div" ref={firstDivRef}></div>
      <div className="second-div" ref={secondDivRef}></div>
      <div className="third-div" ref={thirdDivRef}>
        <div className="dot-container">
          <img src={Dot1} alt="Dot1" />
          <img src={Dot2} alt="Dot2" />
          <img src={Dot3} alt="Dot3" />
        </div>
      </div>
      <div className="fourth-div" ref={fourthDivRef}>
        {currentPage === 1 && (
          <PluginPlayContainer
            setMInputFiles={setSelectedMInputFiles}
            setMTargetFiles={setSelectedMTargetFiles}
            setAInputFiles={setSelectedAInputFiles}
            setATargetFiles={setSelectedATargetFiles}
            setMType={setSelectedType}
            setMUsername={setSelectedUsername}
            typeValue={type}
            usernameValue={username}
          />
        )}
        {/* {currentPage === 2 && <Inprogress />} */}
        {currentPage === 3 && <PluginPlayError />}
        {currentPage === 4 && <PluginPlayDone />}
        <div className="btn-container">
          <span
            className="ppLogout"
            onClick={() => logoutPPUser()}
            aria-disabled
          >
            {" "}
            <LeftOutlined /> &nbsp; Logout{" "}
          </span>

          {currentPage === 1 && (
            <Button
              type="default"
              disabled={
                !calibrationState.submitEnabled ||
                calibrationState.labSampleTime == null ||
                calibrationState.labSampleTime === ""
              }
              className="btn-next"
              onClick={StartCalibration}
            >
              Set Up Refinery Now
            </Button>
          )}
          {currentPage === 3 && (
            <Button
              type="default"
              className="btn-next"
              onClick={redirectToUpload}
            >
              {" "}
              Upload Files Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
export default PluginPlayUpload;
