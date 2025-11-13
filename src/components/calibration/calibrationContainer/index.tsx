/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import "./calibrationContainer.scss";
import Tabs, { TabsProps } from "../calibrationTabs/tabs";
import RequestTab from "../calibrationTabs/requestTab";
import RetrainTabs from "../calibrationTabs/retrainTabs";
import HistoryTab from "../calibrationTabs/historyTab";
const CalibrationContainer = () => {
  const [activeTab, setActiveTab] = useState("1");
  const handleTabClick = (key: string) => {
    setActiveTab(key);
  };
  const items: TabsProps["items"] = [
    {
      key: "1",
      label: `Retrain your Models 
            with Additional Data`,
      children: <RetrainTabs />,
      style: {
        color: "#45526D",
        width: "calc(50% - 1px)",
        marginRight: "1px",
        textAlign: "center",
      },
    },
    // {
    //     key: "2",
    //     label: `Request Calibration File to download for your Facility`,
    //     children: <RequestTab />,
    //     style: { width: "245px",color: "#45526D" },
    // },
    {
      key: "2",
      label: `History of Calibrated Files`,
      children: <HistoryTab />,
      style: {
        width: "calc(50% - 1px)",
        marginRight: "1px",
        textAlign: "center",
        color: "#45526D",
      },
    },
  ];
  return (
    <div className="container-layout">
      {" "}
      <Tabs
        items={items}
        activeTab={activeTab}
        handleTabClick={handleTabClick}
      />{" "}
      {/* content for active tab */}{" "}
      {items.map((item) => {
        if (item.key === activeTab) {
          return item.children;
        }
        return null;
      })}{" "}
    </div>
  );
};
export default CalibrationContainer;
