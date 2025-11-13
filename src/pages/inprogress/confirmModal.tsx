/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Modal } from "antd";
import cancelIcon from "../../assets/images/pluginPlay/cancel.png";
import warnIcon from "../../assets/images/pluginPlay/warn.png";
import "./inprogress.scss";
import "./confirmModal.scss";
import { useEffect, useState } from "react";
import { Button, Typography } from "antd";
import { useAppSelector } from "../../store/hooks";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
import { cancelCalibrationAPI } from "../../redux/calibrationSlice";
interface Props {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmModal: React.FC<Props> = ({ visible, onCancel, onConfirm }) => {
  /* calibration state*/
  const calibrationState = useAppSelector((state) => state.calibration);

  /* calibration cancel state*/
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState<boolean>(false);
  /* calibration dispatch*/
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();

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
    <Modal
      visible={visible}
      footer={null}
      onCancel={onCancel}
      width={527}
      centered
      className="custom-modal"
    >
      {" "}
      <div className="modal-header">
        {" "}
        <img
          src={cancelIcon}
          alt="Close Icon"
          width="34"
          height="34"
          className="close-icon"
          onClick={onCancel}
        />{" "}
      </div>{" "}
      <div className="modal-body">
        {" "}
        <div className="background-circle">
          {" "}
          <img
            src={warnIcon}
            alt="Warn Icon"
            width="24"
            height="24"
            className="warn-icon"
          />{" "}
        </div>{" "}
        <p className="modal-text">Are you sure you want to cancel?</p>{" "}
        <div className="modal-buttons">
          {" "}
          <button
            className="modal-button-yes"
            onClick={() => handleCancelConfirmation(true)}
          >
            {" "}
            Yes, I'm sure{" "}
          </button>{" "}
          <button
            className="modal-button-no"
            onClick={() => handleCancelConfirmation(false)}
          >
            {" "}
            No, I don't cancel{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </Modal>
  );
};
export default ConfirmModal;
