/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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
const ProtectedAdminRoute = (props: any) => {
  const isAdmin = (userDetails: any) => {
    const userDetail = JSON.parse(localStorage.getItem("userDetails") || "{}");

    // console.log(userDetail);

    if (userDetail && userDetail.role !== "admin") {
      return navigate("/auth/login");
    } else {
      return userDetail && userDetail.role === "admin"; // Assuming the user role of admin is 0
    }
  };
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userDetails = localStorage.getItem("userDetails");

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
    const userDetails = JSON.parse(localStorage.getItem("userDetails") || "{}");

    // if (userDetails && userDetails.anyDoneStatus === 0) {
    //   setIsLoggedIn(false);
    //   navigate('/auth/login');
    // }
  };

  useEffect(() => {
    checkAnyDoneStatus();
  }, [userDetails]);

  return <>{isLoggedIn && isAdmin(userDetails) ? props.children : null}</>;
};
export default ProtectedAdminRoute;
