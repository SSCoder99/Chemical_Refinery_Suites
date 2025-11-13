/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useState } from "react";
import { Popover } from "antd";
import tool from "./../../../assets/images/tool.svg";
import tools_expand from "./../../../assets/images/tool_expand.svg";
import selectDown from "./../../../assets/images/select_down.svg";
import selectUp from "./../../../assets/images/select_up.svg";
import "./../../../../src/styles.scss";
import SCIntervalItem from "./../../chart/superChart_Tools/sc_tools_item/sc_interval_item";
import interval from "./../../../assets/images/interval.svg";
import interval_expand from "./../../../assets/images/interval_expand.svg";
import "./sc_tools_dropdown.scss";
const intervalData = [
  {
    name: "10 mins",
    value: "10", // 10m
  },
  {
    name: "20 mins",
    value: "20", // 20m
  },
  {
    name: "30 mins",
    value: "30", // 30m
  },
  {
    name: "1 hour",
    value: "60", // 60m
  },
  {
    name: "4 hours",
    value: "240", // 4*60m
  },
  {
    name: "8 hours",
    value: "480", // 8*60m
  },
  {
    name: "1 day",
    value: "1440", // 24*60m
  },
  {
    name: "1 week",
    value: "10080", // 7*24*60m
  },
  {
    name: "1 month",
    value: "43200", // 30*24*60m
  },
  {
    name: "Show line chart",
    value: "line",
  },
];

const SCIntervalDropdown = () => {
  const [openPopover, setOpenPopover] = useState(false);
  const [toolData, setToolData] = useState<any>(intervalData);
  // Check and set interval value. Default - 10
  //localStorage.getItem('interval') ? localStorage.getItem('interval') : localStorage.setItem('interval', '10');
  const onChange = (selectedItem: any, checked: boolean) => {
    // console.log({ key: selectedItem, val: checked });
    // dispatch(powerChartHolds({ key: selectedItem, val: checked }));
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpenPopover(newOpen);
  };

  return (
    <div>
      <Popover
        placement="bottom"
        trigger="click"
        onOpenChange={handleOpenChange}
        title={<SCIntervalItem changeItem={onChange} toolData={intervalData} />}
      >
        <div className="tools-icon">
          <img
            src={openPopover ? interval_expand : interval}
            alt="list"
            style={{ width: "27px", height: "27px", marginRight: "10px" }}
          />
          <div className={openPopover ? "selectActive" : "in-active"}></div>
          {openPopover ? (
            <img src={selectUp} alt="up" />
          ) : (
            <img src={selectDown} alt="down" />
          )}
        </div>
      </Popover>
    </div>
  );
};

export default SCIntervalDropdown;
