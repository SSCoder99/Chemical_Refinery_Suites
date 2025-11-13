/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "antd";
import cancelIcon from "../assets/images/pluginPlay/cancel.png";
import warnIcon from "../assets/images/pluginPlay/warn.png";
// import "./confirmModal.scss";
import { Button, Typography } from "antd";
import { useDispatch } from "react-redux";
import { ThunkDispatch } from "@reduxjs/toolkit";
interface Props {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

interface UserDetails {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  filePath: string;
  isDeleted: boolean;
  isLoggedIn: boolean;
  location: {
    _id: string;
    name: string;
  };
  aiResult: number;
  anyDoneStatus: number; // Add this property for anyDoneStatus
  adminRequested: boolean;
  lastLoggedIn: string;
  role: string;
}

const isAdmin = (userDetails: any) => {
  const userDetail = JSON.parse(
    localStorage.getItem("userDetails") || "{}"
  ) as UserDetails;

  // console.log(userDetail);

  return userDetail && userDetail.role === "admin"; // Assuming the user role of admin is 0
};
const ProtectedRoute = (props: any) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userDetails = localStorage.getItem("userDetails");
  const [isVisible, setIVisible] = useState(false);

  const checkUserToken = () => {
    const userToken = localStorage.getItem("user-token");
    if (!userToken || userToken === "undefined") {
      setIsLoggedIn(false);
      return navigate("/auth/login");
    }
    setIsLoggedIn(true);
  };
  useEffect(() => {
    checkUserToken();
  }, []);

  const checkAnyDoneStatus = () => {
    const userDetail = JSON.parse(
      localStorage.getItem("userDetails") || "{}"
    ) as UserDetails;

    if (userDetail && userDetail.anyDoneStatus === 0) {
      setIsLoggedIn(false);
      setIVisible(true);
    }
  };

  useEffect(() => {
    checkAnyDoneStatus();
  }, [userDetails]);

  const handleCancelConfirmation = (confirmed: boolean) => {
    localStorage.clear();
    navigate("/auth/login");
  };
  return (
    <>
      {isLoggedIn ? props.children : null}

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
          <p className="modal-text">Please contact Admin..</p>{" "}
          <div className="modal-buttons">
            {" "}
            <button
              className="modal-button-yes"
              onClick={() => handleCancelConfirmation(true)}
            >
              {" "}
              Take Me Back{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </Modal>
    </>
  );
};
export default ProtectedRoute;

//   const userDetails = JSON.parse(localStorage.getItem("userDetails")|| '{}');

//   return <>{isLoggedIn && isAdmin(userDetails) ? children : null}</>;
