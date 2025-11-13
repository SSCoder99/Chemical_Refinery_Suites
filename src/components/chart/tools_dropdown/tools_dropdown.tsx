/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useState, useContext } from "react";
import { Popover } from "antd";
import tool from "./../../../assets/images/tool.svg";
import tools_expand from "./../../../assets/images/tool_expand.svg";
import selectDown from "./../../../assets/images/select_down.svg";
import selectUp from "./../../../assets/images/select_up.svg";
import ToolsItem from "./../../chart/tools_dropdown/tools_item/tools.item";
import { DashboardContext } from "../../../contexts/DashboardContext";
import DashboardConfidenceAreaTool from "../area_chart/dashboard_confidence_area_tool";

const toolsData = [
  {
    name: "Show Confidence Line",
    description:
      "A way of visualizing uncertainty in summary points plotted in a graph",
    id: "confidenceLine",
    isActive: false,
  },
  {
    name: "Above the Threshold Scores",
    description:
      "Highlight all the predictions & lab results, Which are above the threshold.",
    id: "above",
    isActive: false,
  },
  {
    name: "Below the Threshold Scores ",
    description:
      "Highlight all the predictions & lab results, Which are below the threshold.",
    id: "below",
    isActive: false,
  },
  // {
  //   name: "Show Data in Clipping Circuit View",
  //   description: "Clipping is when a signal has its extreme values suppressed",
  //   id: "clippingCircuitView",
  //   isActive: false,
  // },
];

const ToolsDropdown = ({
  dashboardGraphType,
  setDashboardGraphType,
  changeThreshold,
  setChangeThreshold,
  aboveKey,
  setAboveKey,
  belowKey,
  setBelowKey,
}: any) => {
  const [openPopover, setOpenPopover] = useState(false);
  const [toolData, setToolData] = useState<any>(toolsData);
  const { chartState, setChartState } = useContext(DashboardContext);

  const onChange = (checked: boolean, selectedItem: any) => {
    // dispatch(powerChartHolds({ key: selectedItem, val: checked }));
    if (selectedItem === "confidenceLine") {
      if (checked) {
        setDashboardGraphType("rangeArea");
        DashboardConfidenceAreaTool.add(setChartState, "Prediction");
      } else {
        DashboardConfidenceAreaTool.remove(setChartState, "Prediction");
      }
    }

    if (selectedItem === "above") {
      setAboveKey(true);
      setBelowKey(false);
      if (checked) {
        // console.log("Above is Enabled");
        setChangeThreshold("aboveEnabled");
      } else {
        // console.log("Above is Disabled");
        setChangeThreshold("aboveDisabled");
      }
    }

    if (selectedItem === "below") {
      setBelowKey(true);
      setAboveKey(false);
      if (checked) {
        // console.log("Below is Enabled");
        setChangeThreshold("belowEnabled");
      } else {
        // console.log("Below is Disabled");
        setChangeThreshold("belowDisabled");
      }
    }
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
        title={
          <ToolsItem
            changeItem={onChange}
            toolData={toolData}
            openPopover={openPopover}
          />
        }
      >
        <div className="tools-icon">
          <img src={openPopover ? tools_expand : tool} alt="list" />
          <span className={openPopover ? "selectActive" : ""}> Tools </span>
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

export default ToolsDropdown;
