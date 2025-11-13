/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useContext } from "react";
import { useState } from "react";
import { Popover } from "antd";
import tool from "./../../../assets/images/tool.svg";
import tools_expand from "./../../../assets/images/tool_expand.svg";
import selectDown from "./../../../assets/images/select_down.svg";
import selectUp from "./../../../assets/images/select_up.svg";
import "./../../../../src/styles.scss";
import SCToolsItem from "./../../chart/superChart_Tools/sc_tools_item/sc_tools_item";
import ConfidenceAreaTool from "../superChart_Tools/ConfidenceAreaTool";
import MovingAverageTool from "../superChart_Tools/MovingAverageTool";
import ChartContext from "../../../pages/superChart/ChartContext";
import { ToolsContext } from "../../../contexts/ToolsContext";
import { CompareChartContext } from "../../../contexts/CompareChartContext";
import HighlightRiskAreasTool from "./HighlightRiskAreaTool";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
// import { ChartContext } from "../../../pages/superChart/ChartContext";
// import { ToolsContext } from "../../../pages/superChart/ToolsContext";
// import { CompareChartContext } from "../../../pages/superChart/CompareChartContext";

const SCToolsDropdown = ({superChartGraphType, setSuperChartGraphType}: any) => {
  // const { superChartState, setSuperChartState } = useContext(ChartContext);
  const [openPopover, setOpenPopover] = useState(false);
  const { superChartState, setSuperChartState } = useContext(ChartContext);
  const { changeActiveState, toolData, setToolData } = useContext(ToolsContext);
  const { setCompareChart } = useContext(CompareChartContext);
  const { superChartData } = useAppSelector(
    (state: any) => state?.superChartResponse
  );

  const onChange = (checked: boolean, selectedItem: any) => {
    setCompareChart(false);

    if (selectedItem === "showConfidenceLine") {
      if (checked) {
        setSuperChartGraphType("rangeArea");
        ConfidenceAreaTool.add(setSuperChartState, "Prediction");
      } else {
        ConfidenceAreaTool.remove(setSuperChartState, "Prediction");
      }
    }

    if (selectedItem === "movingAverage") {
      if (checked) {
        MovingAverageTool.add(setSuperChartState, "Prediction");
      } else {
        MovingAverageTool.remove(setSuperChartState, "Prediction");
      }
    }

    if (selectedItem === "highlighRiskAreas") {
      if (checked) {
        // HighlightRiskAreasTool.add(setSuperChartState, 670, 680);
        // console.log(superChartState);
        // debugger
        if (superChartState?.custom?.lowerThreshold) {
          HighlightRiskAreasTool.add(
            setSuperChartState,
            superChartState?.custom?.lowerThreshold,
            superChartState?.custom?.upperThreshold
          );
        } else {
          HighlightRiskAreasTool.add(
            setSuperChartState,
            superChartData?.dashboard?.sensor?.lowerThreshold,
            superChartData?.dashboard?.sensor?.upperThreshold
          );
        }
      } else {
        HighlightRiskAreasTool.remove(setSuperChartState);
      }
    }

    const updatedToolData = toolData.map((tool: any) => {
      if (tool.id === selectedItem) {
        return { ...tool, isActive: checked };
      } else {
        return tool;
      }
    });
    setCompareChart(false);
    setToolData(updatedToolData);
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
        title={<SCToolsItem changeItem={onChange} toolData={toolData} />}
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

export default SCToolsDropdown;
