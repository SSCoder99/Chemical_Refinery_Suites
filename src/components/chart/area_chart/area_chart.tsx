/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */

import React, {
  Component,
  useEffect,
  useContext,
  useState,
  useRef,
} from "react";
import { Col, Row } from "antd";
import ReactApexChart from "react-apexcharts";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { Button } from "antd";
import upArrow from "./../../../assets/images/upArrow.svg";
import downArrow from "./../../../assets/images/downArrow.svg";
import bothArrow from "./../../../assets/images/both_threshold.svg";
import "../../../../src/chartStyles.scss";
import DashboardInfoBar from "../dashboard_info_bar/dashboard_info_bar";
import { Card } from "antd";
import { ColorRing } from "react-loader-spinner";
import closeIcon from "../../../assets/images/closeIcon.svg";
import { DashboardContext } from "../../../contexts/DashboardContext";
// import closeIcon from "../../../assets/images/dash_xIcon.svg";
// import { DashboardContext } from "../../../contexts/DashboardContext";

const AreaChart = ({
  setProductType,
  resetThreshold,
  isLoading,
  setIsLoading,
  dashboardGraphType,
  setDashboardGraphType,
  changeThreshold,
  setChangeThreshold,
  aboveKey,
  setAboveKey,
  belowKey,
  setBelowKey,
}: any) => {
  const [defaultThresholdLine, setDefaultThresholdLine] = useState(true);

  const [upperThresholdState, setUpperThresholdState] = useState([]);
  const [lowerThresholdState, setLowerThresholdState] = useState([]);

  var [upperThresholdCount, setUpperThresholdCount] = useState("");
  var [belowThresholdCount, setBelowThresholdCount] = useState("");
  var [bothThresholdCount, setBothThresholdCount] = useState("");

  const [upperThreshold, setUpperThreshold] = useState(null); // For Getting UpperThreshold Values
  const [lowerThreshold, setLowerThreshold] = useState(null); // For Getting LowerThreshold Values

  const [showUpperDataLabels, setShowUpperDataLabels] = useState(false); // For Setting UpperThreshold Datalabels
  const [showLowerDataLabels, setShowLowerDataLabels] = useState(false); // For Setting LowerThreshold Datalabels

  const { chartsData } = useAppSelector(
    (state: any) => state?.dashboardResponse
  );
  // console.log("Area Page : ChartsData -->", state?.dashboardResponse);

  // Info Bar Code Starts Here :::
  const stateRef = useRef<any>(null);
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [selectedButton, setSelectedButton] = useState("");
  const { chartState, setChartState } = useContext(DashboardContext);
  const [visible, setVisible] = useState(true);
  var [data, setData] = useState<any>(null);
  var [sensorData, setSensorData] = useState<any>(null);

  // OnClick Chart to Show InfoBar :::
  let handleChartClick = (event: any, chartContext: any, eventParams: any) => {
    const predictionSeriesIndex = stateRef?.current?.series.findIndex(
      (item: any) => item["name"].toLowerCase() === "Prediction".toLowerCase()
    );
    const labResultSeriesIndex = stateRef?.current?.series.findIndex(
      (item: any) => item["name"].toLowerCase() === "Lab Result".toLowerCase()
    );
    const mySeriesIndex = eventParams?.seriesIndex;
    const otherSeriesIndex =
      mySeriesIndex === predictionSeriesIndex
        ? labResultSeriesIndex
        : predictionSeriesIndex;
    let selectedData: any = {
      x: chartsData?.dashboard?.airesults[eventParams?.dataPointIndex]
        ?.timeStamp,
      y: [
        stateRef?.current?.series[otherSeriesIndex]?.data[
          eventParams?.dataPointIndex
        ],
      ],
    };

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
    selectedData = selectedData?.y?.[0];
    if (selectedData) {
      selectedData.isPrediction = mySeriesIndex == predictionSeriesIndex;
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
  // Info Bar Code Ends Here :::

  // On 1 Day, 1 Week & 1 Month Selection, Resetting the Threshold Count and DataLabels :::
  useEffect(() => {
    if (resetThreshold) {
      // console.log("Inside Use-Effect --- ", resetThreshold);
      setShowUpperDataLabels(false);
      setShowLowerDataLabels(false);
      setUpperThresholdCount("0");
      setBelowThresholdCount("0");
      setBothThresholdCount("0");
      setSelectedButton("");
    }
  }, [resetThreshold]);

  // Default Above Threshold Line :::
  const defaultAboveThreshold = () => {
    const aboveArray = [];
    const thresholdArrayLength = data?.length;

    for (let i = 0; i < thresholdArrayLength; i++) {
      const upperThreshold = sensorData?.upperThreshold;
      aboveArray.push({ x: data[i].x, y: [upperThreshold, upperThreshold] });
    }
    // console.log("Above Threshold Array >>> ", aboveArray);
    return aboveArray;
  };
  // Default Below Threshold Line :::
  const defaultBelowThreshold = () => {
    const belowArray: any = [];
    const thresholdArrayLength = data?.length;

    for (let i = 0; i < thresholdArrayLength; i++) {
      const lowerThreshold = sensorData?.lowerThreshold;
      belowArray.push({ x: data[i].x, y: [lowerThreshold, lowerThreshold] });
    }
    // console.log("Below Threshold Array >>> ", belowArray);
    return belowArray;
  };

  // Loading Initial Chart Data :::
  useEffect(() => {
    if (chartsData && Object.keys(chartsData).length !== 0) {
      setData(
        (data = chartsData?.dashboard?.airesults.map((i: any) => {
          return {
            x: i.timeStamp,
            prediction: i.prediction,
            target: i.target,
          };
        }))
      );

      setSensorData((sensorData = chartsData?.dashboard?.sensor));

      const newDashboardChartState: any = {
        series: [
          {
            type: "area",
            name: "Prediction",
            data: data?.map((d: any, index: any) => {
              const predictionParam = parseFloat(d.prediction?.toFixed(2));
              return {
                x: d.x,
                y: [predictionParam, predictionParam],
              };
            }),
          },
          {
            type: "line",
            name: "Lab Result",
            data: data?.map((d: any, index: any) => {
              return {
                x: d.x,
                y: [d.target, d.target],
              };
            }),
          },
          {
            type: "line",
            name: "Upper Threshold",
            data: defaultThresholdLine
              ? defaultAboveThreshold()
              : upperThresholdState,
          },
          {
            type: "line",
            name: "Lower Threshold",
            data: defaultThresholdLine
              ? defaultBelowThreshold()
              : lowerThresholdState,
          },
        ],
        options: {
          chart: {
            toolbar: {
              show: true,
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
            //   // dataPointSelection: (event: any, chartContext: any, config: any) => {
            //   //   console.log("@@@@@@@@@@@@ ---- ",chartContext, config);
            //   // },
            //   click: (event: any, chartContext: any, eventParams: any) =>
            //     handleChartClick(event, chartContext, eventParams),
            // },
          },
          annotations: {
            points: [
              {
                x: new Date("30 Aug 2023").getTime(),
                y: 95.5,
                marker: {
                  size: 12,
                  fillColor: "brown",
                  strokeColor: "black",
                  radius: 2,
                },
                label: {
                  borderColor: "none",
                  offsetY: 0,
                  style: {
                    color: "black",
                    background: "none",
                  },
                  text: "My Point",
                },
              },
            ],
          },
          tooltip: {
            enabled: true,
            followCursor: true,
            shared: true,
            intersect: false,
            position: "topRight",
            theme: true,
            // markers : {
            //   size: 5,
            // },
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
          colors: ["#EA642B", "#0B3B2D", "#DA1616", "#DA1616"],
          dataLabels: {
            enabled: showUpperDataLabels || showLowerDataLabels,
            position: "bottom",
            textAnchor: "end",
            offsetX: 0,
            offsetY: 50,
            style: {
              fontSize: "16px",
              fontFamily: "Helvetica, Arial, sans-serif",
              fontWeight: "bold",
              colors: [
                function ({ seriesIndex, dataPointIndex, w }: any) {
                  if (
                    w?.config?.series[seriesIndex]?.data[dataPointIndex]
                      ?.y[0] >= chartsData?.dashboard?.sensor?.upperThreshold
                  ) {
                    return "#EA642B";
                  }
                  if (
                    w?.config?.series[seriesIndex]?.data[dataPointIndex]
                      ?.y[0] <= chartsData?.dashboard?.sensor?.lowerThreshold
                  ) {
                    return "#00AAAA";
                  }
                },
              ],
            },
            background: {
              enabled: true,
              padding: 10,
              borderRadius: 10,
              borderWidth: 2,
              borderColor: "#fff",
            },
            formatter: function (val: any, opt: any) {
              if (opt.seriesIndex === 0) {
                if (
                  upperThresholdState.length !== 0 &&
                  upperThreshold !== null &&
                  val >= upperThreshold &&
                  showUpperDataLabels
                ) {
                  return val;
                }
                if (
                  lowerThresholdState.length !== 0 &&
                  lowerThreshold !== null &&
                  val <= lowerThreshold &&
                  showLowerDataLabels
                ) {
                  return val;
                }
              }
            },
          },
          stroke: {
            width: [3, 3, 2, 2],
            curve: ["smooth", "straight", "straight", "straight"],
            dashArray: [0, 0, 3, 3],
            colors: ["#EA642B", "#0B3B2D", "#DA1616", "#DA1616"],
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
          fill: {
            colors: ["#EA642B", "#0B3B2D", "#DA1616", "#DA1616"],
            type: ["gradient", "solid", "solid", "solid"],
            gradient: {
              shade: "dark",
              type: "vertical",
              opacityFrom: 0.4,
              opacityTo: 0.3,
            },
          },
          xaxis: {
            type: "datetime",
            categories: chartsData?.dashboard?.airesults.map(
              (i: any) => i?.timeStamp
            ),
            tickAmount: 10,
            tooltip: {
              enabled: true,
              style: {
                color: "#000000",
              },
            },
          },
          yaxis: {
            opposite: true,
            tickAmount: 7,
            max: chartsData?.dashboard?.high + 1,
            min: chartsData?.dashboard?.low - 1,
            crosshairs: {
              show: true,
              position: "back",
            },
            tooltip: {
              enabled: true,
              style: {
                color: "#000000",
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
      };
      setChartState(newDashboardChartState);
      stateRef.current = newDashboardChartState;
    }
  }, [chartsData, showUpperDataLabels, showLowerDataLabels]);

  // Click Above Threshold Button :::
  const showAboveThreshold = () => {
    const aboveArray = [];
    const thresholdArrayLength = chartsData?.dashboard?.airesults?.length;
    for (let i = 0; i < thresholdArrayLength; i++) {
      const upperThreshold = sensorData?.upperThreshold;
      aboveArray.push({ x: data[i].x, y: [upperThreshold, upperThreshold] });
    }
    var predictionArr = chartsData?.dashboard?.airesults.map(
      (i: any) => i.prediction
    );
    var ThresholdArr = aboveArray;
    var match = [];
    for (let predValue of predictionArr) {
      if (ThresholdArr.find((val: any) => val?.y[0] < predValue))
        match.push(predValue);
    }
    const upperCount: any = match.length;
    // console.log("Upper Threshold Values and Count -- ", match, upperCount);
    setUpperThresholdCount(upperCount);
    upperThresholdCount = upperCount;
    return aboveArray;
  };
  // Click Below Threshold Button :::
  const showBelowThreshold = () => {
    const belowArray: any = [];
    const thresholdArrayLength = chartsData?.dashboard?.airesults?.length;
    for (let i = 0; i < thresholdArrayLength; i++) {
      const lowerThreshold = chartsData?.dashboard?.sensor?.lowerThreshold;
      belowArray.push({ x: data[i].x, y: [lowerThreshold, lowerThreshold] });
    }
    var predictionArr = chartsData?.dashboard?.airesults.map(
      (i: any) => i.prediction
    );
    var ThresholdArr = belowArray;
    var match = [];
    for (let predValue of predictionArr) {
      if (ThresholdArr.find((val: any) => val?.y[0] > predValue))
        match.push(predValue);
    }
    const belowCount: any = match.length;
    // console.log("Lower Threshold Values and Count -- ", match, belowCount);
    setBelowThresholdCount(belowCount);
    belowThresholdCount = belowCount;
    return belowArray;
  };

  useEffect(() => {
    if (changeThreshold) {
      handleThreshold(changeThreshold, aboveKey, belowKey);
    }
  }, [changeThreshold]);

  const handleThreshold = (type: any, aboveKey: any, belowKey: any) => {
    if (aboveKey == true) {
      console.log("Type - ", type);
      if (type === "aboveEnabled") {
        // console.log("Above True Hai");
        setShowUpperDataLabels(true);
        const aboveThreshold: any = showAboveThreshold();
        setUpperThresholdState(aboveThreshold);
        setUpperThreshold(chartsData?.dashboard?.sensor?.upperThreshold);
      } else {
        // console.log("Above False Hai");
        setShowUpperDataLabels(false);
      }
    }
    if (belowKey == true) {
      console.log("Type - ", type);
      if (type === "belowEnabled") {
        // console.log("Below True Hai");
        setShowLowerDataLabels(true);
        const belowThreshold: any = showBelowThreshold();
        setLowerThresholdState(belowThreshold);
        setLowerThreshold(chartsData?.dashboard?.sensor?.lowerThreshold);
      } else {
        // console.log("Below False Hai");
        setShowLowerDataLabels(false);
      }
    }
  };

  return (
    <>
      {/* InfoBar HTML Code Starts Here ::: */}
      {selectedPoint && (
        <DashboardInfoBar
          selectedData={selectedPoint}
          hideInfobar={() => {
            setSelectedPoint(null);
          }}
        />
      )}
      {/* InfoBar HTML Code Ends Here ::: */}

      <div className="Area_CS_Chart">
        <Card style={{ width: "99%" }}>
          <Row>
            <Col span={24}>
              <div id="chart" style={{ marginLeft: "30px" }}>
                {isLoading ? (
                  <div className="dashboard-loader-container spinner">
                    <ColorRing
                      visible={true}
                      colors={[
                        "#00570E",
                        "#00570E",
                        "#00570E",
                        "#00570E",
                        "#00570E",
                      ]}
                      ariaLabel="blocks-loading"
                      height={80}
                      width={"80%"}
                    />
                  </div>
                ) : (
                  <>
                    {Object.keys(chartsData).length !== 0 ? (
                      <ReactApexChart
                        // type="rangeArea"
                        type={
                          dashboardGraphType == "line" ? "line" : "rangeArea"
                        }
                        options={chartState.options}
                        series={chartState.series}
                        width={"100%"}
                        height={600}
                        // key={`${showUpperDataLabels}-${showLowerDataLabels}`}
                      />
                    ) : (
                      ""
                    )}
                    {/* <div id="sticky-mode"></div> */}
                  </>
                )}
                {/* <p className="copyright">
                  Tip: Click on any point to get further information on the
                  selected.
                </p> */}
              </div>
            </Col>
          </Row>
        </Card>
      </div>
    </>
  );
}; // Const Area Chart Ends Here :::

export default AreaChart;
