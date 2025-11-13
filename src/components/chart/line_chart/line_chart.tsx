/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */

import React, {
  Component,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Col, Row, Button } from "antd";
import ReactApexChart from "react-apexcharts";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { jsPDF } from "jspdf";
import "../../../../src/chartStyles.scss";
import ChartContext from "../../../pages/superChart/ChartContext";
import "./line_chart.scss";
import { ElementMonitor } from "../superChart_Tools/ElementMonitor";
import ConfidenceAreaTool from "../../chart/superChart_Tools/ConfidenceAreaTool";
import MovingAverageTool from "../superChart_Tools/MovingAverageTool";
import HighlightRiskAreasTool from "../superChart_Tools/HighlightRiskAreaTool";
import { ToolsContext } from "../../../contexts/ToolsContext";
import { InfoBarComponent } from "./info_bar";

const LineChart = ({
  setProductType,
  superChartGraphType,
  setSuperChartGraphType,
}: any) => {
  const stateRef = useRef<any>(null);
  const [thresholdState, setThresholdState] = useState([]);
  const chartRef = useRef<any>(null);
  const { superChartState, setSuperChartState } = useContext(ChartContext);
  // const [ superChartState, setSuperChartState ] = useState({options: {},
  //   series: [] as any[]
  // });
  const { changeActiveState } = useContext(ToolsContext);

  const { superChartData } = useAppSelector(
    (state: any) => state?.superChartResponse
  );

  // #region InfoBar
  const [selectedPoint, setSelectedPoint] = useState<any>(null);

  let handleChartClick = (event: any, chartContext: any, eventParams: any) => {
    const predictionSeriesIndex = stateRef?.current?.series.findIndex(
      (item: any) => item["name"].toLowerCase() === "Prediction".toLowerCase()
    );
    const labResultSeriesIndex = stateRef?.current?.series.findIndex(
      (item: any) => item["name"].toLowerCase() === "Lab Result".toLowerCase()
    );

    const mySeriesIndex = eventParams?.seriesIndex;
    const otherSeriesIndex =
      mySeriesIndex == predictionSeriesIndex
        ? labResultSeriesIndex
        : predictionSeriesIndex;

    const selectedData =
      stateRef?.current?.series[otherSeriesIndex]?.data[
        eventParams?.dataPointIndex
      ];
    function convertDateFormat(dateString: any) {
      const date = new Date(dateString);
      const offset = date.getTimezoneOffset() * 60000;
      const localDate = new Date(date.getTime() + offset);
      const options = {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      const formattedDate = new Intl.DateTimeFormat(
        "en-SA",
        options as any
      ).format(localDate);
      return formattedDate;
    }

    if (selectedData) {
      selectedData.isPrediction = mySeriesIndex === predictionSeriesIndex;
      if (selectedData.isPrediction) {
        selectedData.labResult = Math.round(selectedData.y?.[0] * 100) / 100;
        selectedData.confidence = 80;
      } else {
        selectedData.prediction = Math.round(selectedData.y?.[0] * 100) / 100;
        selectedData.gapBetween = "2";
      }
      selectedData.dateTime = convertDateFormat(selectedData.x);
      selectedData.PITag = "208AI0001E.PV";
    }
    setSelectedPoint(selectedData);
  };

  // console.log("Line Page : SuperChartData -->", superChartData?.dashboard);

  // Chart Plotting Parameters Configuration is Here :::

  setTimeout(() => {
    new ElementMonitor('[seriesName="Prediction"]').startMonitoring((added) => {
      const predictionChartVisible = added?.length == 0;
      if (!predictionChartVisible) {
        // console.log("hidden");
        ConfidenceAreaTool.remove(setSuperChartState, "Prediction");
        changeActiveState("showConfidenceLine", false);
        changeActiveState("movingAverage", false);
        MovingAverageTool.remove(setSuperChartState, "Prediction");
      }
    }, /inactive/);
  }, 1000);

  useEffect(() => {
    if (superChartData && Object.keys(superChartData).length !== 0) {
      const data = superChartData?.dashboard?.airesults.map((i: any) => {
        return {
          x: i.timeStamp,
          prediction: i.prediction,
          target: i.target,
        };
      }); //.slice(-100);

      if (!data) return;
      // console.log("datadatadata", data);

      const upper = superChartData?.dashboard?.sensor?.upperThreshold;
      const lower = superChartData?.dashboard?.sensor?.lowerThreshold;

      let minVal =
        Math.min(...data?.map((d: any) => Math.min(d?.prediction, d?.target))) -
        20;
      let maxVal =
        Math.max(...data?.map((d: any) => Math.max(d?.prediction, d?.target))) +
        20;

      const newSuperChartState = {
        series: [
          {
            name: "Prediction",
            type: "line",
            data: data?.map((d: any, index: any) => {
              return {
                x: d.x,
                y: [d.prediction, d.prediction],
              };
            }),
          },
          {
            name: "Lab Result",
            type: "line",
            data: data?.map((d: any, index: any) => {
              return {
                x: d.x,
                y: [d.target, d.target],
              };
            }),
          },
          {
            name: "Threshold",
            type: "line",
            data: data?.map((d: any, index: any) => {
              return {
                x: d.x,
                y: [upper, upper],
              };
            }),
          },
          {
            name: "Lower Threshold",
            type: "line",
            data: data?.map((d: any, index: any) => {
              return {
                x: d.x,
                y: [lower, lower],
              };
            }),
          },
        ],
        options: {
          chart: {
            id: "LineGraph",
            toolbar: {
              show: true,
              position: "bottom",
              horizontalAlign: "center",
              tools: {
                zoom: true,
                selection: true,
                pan: true,
                reset: true,
                zoomin: true,
                zoomout: true,
                download: false,
              },
            },
            // events: {
            //   click: (event: any, chartContext: any, eventParams: any) =>
            //     handleChartClick(event, chartContext, eventParams),
            // },
          },
          tooltip: {
            enabled: true,
            followCursor: false,
            shared: true,
            intersect: false,
            position: "topRight",
            theme: true,
            style: {
              color: "#000000",
            },
            x: {
              show: true,
              format: "dd MMM | HH:mm TT",
            },
            y: {
              show: true,
            },
          },
          colors: ["#EA642B", "#0B3B2D", "#EA2B2B", "#EA2B2B"],
          dataLabels: {
            enabled: false,
          },
          stroke: {
            width: [3, 3, 2, 2],
            curve: ["smooth", "straight", "straight", "straight"],
            dashArray: [0, 0, 5, 5],
            colors: ["#EA642B", "#0B3B2D", "#EA2B2B", "#EA2B2B"],
          },
          fill: {
            colors: [
              "transparent",
              "transparent",
              "transparent",
              "transparent",
            ],
          },
          grid: {
            show: true,
            borderColor: "#B8B8B8",
            strokeDashArray: 5,
            position: "back",
            row: {
              colors: ["#FFFFFF", "transparent"],
              opacity: 0.5,
            },
            xaxis: {
              lines: {
                show: false,
              },
            },
            yaxis: {
              lines: {
                show: true,
              },
            },
          },
          xaxis: {
            type: "datetime",
            categories: data?.map((d: any) => d.x),
            tickAmount: 10,
          },
          yaxis: {
            max: superChartData.dashboard.high + 1,
            min: superChartData.dashboard.low - 1,
            tickAmount: 7,
            opposite: true,
            crosshairs: {
              show: true,
              position: "back",
            },
            tooltip: {
              enabled: true,
              style: {
                color: "#EA642B",
              },
            },
            labels: {
              formatter: (val: any) => {
                return val?.toFixed(2) + " PPM";
              },
            },
          },
          legend: {
            position: "bottom",
            horizontalAlign: "right",
            offsetX: 0,
            offsetY: 15,
            height: 40,
          },
        },
        custom: {
          lowerThreshold: superChartData?.dashboard?.sensor?.lowerThreshold,
          upperThreshold: superChartData?.dashboard?.sensor?.upperThreshold,
        },
      };
      setSuperChartState(newSuperChartState);
      stateRef.current = newSuperChartState;
    }
  }, [superChartData]);

  // debugger
  return (
    <>
      {selectedPoint && (
        <InfoBarComponent
          selectedData={selectedPoint}
          hideInfobar={() => {
            setSelectedPoint(null);
          }}
        />
      )}
      <div className="CS_Chart">
        <Row>
          <Col span={24}>
            <div id="chart" style={{ marginLeft: "30px" }}>
              {Object.keys(superChartState.options).length !== 0 &&
                superChartState.series.length !== 0 && (
                  <ReactApexChart
                    ref={chartRef}
                    options={superChartState.options}
                    series={superChartState.series}
                    // type="rangeArea"
                    type={superChartGraphType == "line" ? "line" : "rangeArea"}
                    width={"100%"}
                    height={525}
                  />
                )}

              <p className="copyrightSuperChart">
                Tip: Click on any point to get further information on the
                selected.
              </p>
            </div>
          </Col>
        </Row>
      </div>

      {/* Main Div Ends Here ::: */}
    </>
  );
};

export default LineChart;
