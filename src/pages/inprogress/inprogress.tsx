/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { Row, Col, Card } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import "./inprogress.scss";
import PluginPlayContent from "../../components/pluginPlayContent";
import PluginPlayInprogressLeft from "../../components/pluginPlayInprogressLeft";
import { Button, Typography } from "antd";
import arrowRight from "../../assets/images/pluginPlay/arrow.svg";
import groupImg from "../../assets/images/pluginPlay/group.png";
import boxImg from "../../assets/images/pluginPlay/box.png";
import calibrateImg from "../../assets/images/pluginPlay/calibrate.png";
import loaderImg from "../../assets/images/pluginPlay/loader.gif";
import { Modal } from "antd";
import ConfirmModal from "./confirmModal";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
import {
  cancelCalibrationAPI,
  fetchCalibrationDetails,
  setGetDataInpCardStatus,
  setGetDataPer,
  setGetDataStatus,
  setGetDataTimeLeft,
} from "../../redux/calibrationSlice";
import socket from "../../shared/WebSocket";
import { useNavigate } from "react-router-dom";

interface Data {
  title: string;
  description: string;
  percentage: string;
}

// const mockData: Data[] = [
//   { title: "1.Let us handle everything", description: "" },
//   { title: "2.Setting target feature", description: "" },
//   { title: "3.Let us handle everything", description: "" },
//   { title: "Let us handle everything", description: "" },
//   { title: "4.Setting Let us handle everything  feature", description: "" },
//   { title: "5.Thanks", description: "" },
//   { title: "6.Setting target feature", description: "" },
//   { title: "7.Let us handle everything", description: "" },
//   { title: "8.Let us handle everything", description: "" },
//   { title: "9.Setting Let us handle everything  feature", description: "" },
//   { title: "10.Thanks", description: "" },
// ];

const LoadingSpinner = () => (
  <div className="spin-container">
    <LoadingOutlined />
  </div>
);

const InprogressStatus: React.FC = () => {
  const { Text } = Typography;

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [updatedFileData, setUpdatedFileData] = useState(null);

  let navigate = useNavigate();
  const dispatchs = useDispatch<ThunkDispatch<any, any, any>>();

  /* calibration state*/
  const calibrationState = useAppSelector((state) => state.calibration);

  /* calibration cancel state*/
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState<boolean>(false);
  /* calibration dispatch*/
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const [inpCardData, setInpCardData] = useState<Data[]>(
    calibrationState?.getData[0]?.inprogressList || []
  );

  // To show progress bar
  const [progress, setProgress] = useState<number>(
    calibrationState?.getData[0]?.percentage || 0
  );

  /* calibration progress set*/
  useEffect(() => {
    setProgress(calibrationState?.getData[0]?.percentage || 1);
    setInpCardData(calibrationState?.getData[0]?.inprogressList || []);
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

  useEffect(() => {
    if (calibrationState.getData[0]) {
      if (calibrationState.getData[0].status !== "inprogress") {
        navigate("/pluginPlay");
      }
    }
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

  useEffect(() => {
    socket.on("CalibrationfileDataUpdated", (updatedFileData) => {
      // console.log(updatedFileData);
      // console.log(calibrationState);

      setUpdatedFileData(updatedFileData);
      if (
        updatedFileData.refinery === calibrationState.getData[0].refinery &&
        updatedFileData.username === calibrationState.getData[0].username
      ) {
        dispatch(setGetDataStatus(updatedFileData.status));
        dispatch(setGetDataTimeLeft(updatedFileData.timeLeft));
        dispatch(setGetDataPer(updatedFileData?.percentage));
        dispatch(setGetDataInpCardStatus(updatedFileData?.inprogressList));
      }
    });
    return () => {
      socket.off("CalibrationfileDataUpdated");
    };
  }, [calibrationState]);

  const handleCancelClick = () => {
    setShowModal(true);
  };

  const handleCancelConfirm = () => {
    // Perform cancel operation
  };

  const handleCancelCancel = () => {
    setShowModal(false);
  };
  const cardsSectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (cardsSectionRef.current) {
      cardsSectionRef.current.scrollTop = cardsSectionRef.current.scrollHeight;
    }
  }, [inpCardData]);
  return (
    <div className="inprogress-container">
      <Row>
        <Col span={7} className="left">
          <PluginPlayInprogressLeft />
        </Col>
        <Col span={17} className="right">
          <div className="content-inprogress">
            <h2 className="inp-title">Setting up your gas plant...</h2>
            <p className="description">
              Sit back, relax, and let us take care of the rest. The process can
              take up to <span className="hrs">24 hours </span> to complete.
            </p>

            <h3 className="subtitle">Happening Right Now</h3>
            <div ref={cardsSectionRef} className="cards-section">
              {inpCardData?.length === 0 ? (
                <img
                  className="loader-icon-noData"
                  src={loaderImg}
                  alt="spinner-No data"
                />
              ) : (
                <Row gutter={[16, 0]}>
                  {inpCardData?.map((item: Data, index: number) => (
                    <Col span={8} key={index} className="card-col">
                      <>
                        <Card className="card" bordered={false}>
                          {item.percentage === "100%" ? (
                            <div className="success-message"></div>
                          ) : (
                            <img
                              className="loader-icon"
                              src={loaderImg}
                              alt="spinner-No data"
                            />
                          )}

                          {/* <LoadingSpinner /> */}
                          <p className="card-title-sec">{item.title}</p>

                          <div className="inprogress-progress-bar-inside-card">
                            <Text
                              className="inprogress-percent-text-inside-card"
                              style={{
                                position: "absolute",
                                top: "-27px",
                                right: "0",
                              }}
                            >
                              {item.percentage}
                            </Text>
                            <div
                              className="inprogress-progress-bar-fill-inside-card"
                              style={{ width: `${item.percentage}` }}
                            ></div>
                            <div className="inprogress-progress-bar-tracker-inside-card"></div>
                          </div>
                        </Card>
                      </>
                    </Col>
                  ))}
                </Row>
              )}
            </div>
            <hr className="line" />
            <span className="cancel-upload" onClick={handleCancelClick}>
              Cancel Uploading
            </span>
            <div className="section-e">
              <div className="left-e">
                <p className="text-e">
                  <div className="inprogress-content-left">
                    <span className="abilities-div">Let’s talk abilities</span>
                    <b className="abilities-hdr-div">
                      Start getting Predictions within just{" "}
                      <span className="spl-clr">24-hours.</span>
                    </b>
                    <span className="abilities-desc-div">
                      Our powerful systems are <b>x92</b> faster than ever! No
                      more waiting weeks for chemical predictions.{" "}
                    </span>
                  </div>
                </p>
              </div>
              <div className="right-e">
                <img src={arrowRight} alt="Placeholder" />
              </div>
            </div>
            <hr className="line" />
            <div className="section-f">
              <div className="left-f">
                <img src={groupImg} alt="Placeholder" />
              </div>
              <div className="right-f">
                <p className="text-f">
                  <div className="inprogress-content-left">
                    <b className="abilities-hdr-div">
                      Customized and{" "}
                      <span className="spl-clr">specialized</span> models for
                      gas plants
                    </b>
                    <span className="abilities-desc-div">
                      Our models are based on the latest research and
                      development, and they are constantly being updated to
                      ensure that they provide the most accurate and reliable
                      predictions.{" "}
                    </span>
                  </div>
                </p>
              </div>
            </div>
            <hr className="line" />
            <div className="section-e">
              <div className="left-e">
                <p className="text-e">
                  <div className="inprogress-content-left">
                    <b className="abilities-hdr-div">
                      Highly tailored feature
                      <span className="spl-clr">
                        &nbsp;engineering pipelines.
                      </span>
                    </b>
                    <span className="abilities-desc-div">
                      Our highly tailored feature engineering pipelines are
                      designed to extract the most relevant and useful
                      information from your data. Specifically designed for
                      Aramco facilities.{" "}
                    </span>
                  </div>
                </p>
              </div>
              <div className="right-e">
                <img src={boxImg} alt="Placeholder" />
              </div>
            </div>

            <hr className="line" />
            <div className="section-f">
              <div className="left-f">
                <img src={calibrateImg} alt="Placeholder" />
              </div>
              <div className="right-f">
                <p className="text-f">
                  <div className="inprogress-content-left">
                    <b className="abilities-hdr-div">
                      Calibrate models
                      <span className="spl-clr"> whenever</span> you like.
                    </b>
                    <span className="abilities-desc-div">
                      Improve the accuracy, reliability, and data consistency of
                      your predictions. Our calibration and retraining service
                      will keep your models accurate and reliable, no matter
                      what.{" "}
                    </span>
                  </div>
                </p>
              </div>
            </div>
          </div>
        </Col>
      </Row>
      {showModal && (
        <ConfirmModal
          visible={showModal}
          onCancel={handleCancelCancel}
          onConfirm={handleCancelConfirm}
        />
      )}
    </div>
  );
};
export default InprogressStatus;
