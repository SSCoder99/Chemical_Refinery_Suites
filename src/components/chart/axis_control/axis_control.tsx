/* eslint-disable eqeqeq */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */

import React, { Component, useContext, useEffect, useState } from "react";
import axisControlIcon from "./../../../assets/images/axisControlIcon.svg";
import GreenAxisIcon from "./../../../assets/images/green_axisIcon.svg";
import axisControlModalIcon from "../../../assets/images/axisControlModalIcon.svg";
import closeIcon from "../../../assets/images/closeIcon.svg";
import { Button, Modal, Input, Typography } from "antd";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import "./axis_control.scss";
import ChartContext from "../../../pages/superChart/ChartContext";
import AxisControlTool from "../line_chart/AxisControlTool";

const AxisControl = ({
  props,
  axisControlFlag,
  setAxisControlFlag,
  activeRange,
  setActiveRange,
  catchAxisRange,
  setCatchAxisRange,
  setMakeDateCompareDisabled,
}: any) => {
  const dispatch = useAppDispatch();
  const { Text } = Typography;

  const [isModalOpen, setIsModalOpen] = useState(false);
  var [fromValue, getFromValue] = useState<string>("");
  var [toValue, getToValue] = useState<string>("");

  const { superChartState, setSuperChartState } = useContext(ChartContext);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const applyRange = () => {
    setMakeDateCompareDisabled("yes");
    // console.log("Active Range ", activeRange);
    setCatchAxisRange(activeRange);
    catchAxisRange = activeRange;
    setActiveRange("");
    setAxisControlFlag("MakeActive");
    let formDataArr = {
      val1: `${fromValue}`,
      val2: `${toValue}`,
    };
    handleCancel();
    AxisControlTool.add(
      superChartState,
      setSuperChartState,
      parseFloat(fromValue),
      parseFloat(toValue)
    );
  };

  return (
    <>
      {/* <div className="axisModal"> */}
      <img
        src={
          axisControlFlag === "MakeActive" ? axisControlIcon : axisControlIcon
        }
        alt="list"
        style={{ gap: "4px", display: "flex" }}
      />
      &nbsp;&nbsp;
      <span className="no-wrap" onClick={showModal}>
        Axis Controls
      </span>
      {/* Axis Control Modal Code Starts Here */}
      <Modal
        className="axisControlModal"
        open={isModalOpen}
        footer={null}
        closable={false}
      >
        <img
          src={closeIcon}
          onClick={handleCancel}
          alt="closeIcon"
          style={{ marginLeft: "95%" }}
        />
        <img
          src={axisControlModalIcon}
          alt="AxisModalIcon"
          style={{ marginLeft: "43%", marginTop: "-5%" }}
        />
        <p className="axisHeading">Axis Control</p>
        <p className="axisDetail">Show on Y axis only the values from </p>

        <div className="input-box">
          <Input
            suffix="PPM"
            className="input-from-to"
            onChange={(event) => getFromValue(event.target.value)}
          />
          &nbsp;
          <Text className="to"> to </Text>&nbsp;
          <Input
            suffix="PPM"
            className="input-from-to"
            onChange={(event) => getToValue(event.target.value)}
          />
        </div>

        <div className="btn-box">
          <Button
            className="access-apply"
            disabled={!(fromValue && toValue)}
            onClick={() => applyRange()}
          >
            Apply
          </Button>
        </div>
      </Modal>
      {/* </div> */}
    </>
  );
};

export default AxisControl;
