/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import React, {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { RightOutlined } from "@ant-design/icons";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import { Col, Row } from "antd";
import ReactApexChart from "react-apexcharts";
import { useNavigate } from "react-router-dom";
import { Button } from "antd";
import upArrow from "./../../../assets/images/upArrow.svg";
import downArrow from "./../../../assets/images/downArrow.svg";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import SCToolsDropdown from "../superChart_Tools/sc_tools_dropdown";
import requestFeedback from "./../../../assets/images/requestSpeaker.svg";
import exportIcon from "./../../../assets/images/exportIcon.svg";
import axisControl from "./../../../assets/images/axisControl.svg";
import riskDistribution from "./../../../assets/images/riskDistribution.svg";
import compareModel from "./../../../assets/images/compareModel.svg";
import moment from "moment";
import jsonDataSample from "./json.json";
import { convertToMomentFormat } from "../../../shared/dateConvert";
import { ColorRing } from "react-loader-spinner";
import "./candleStick.scss";
import CandleStickInfoBar from "../line_chart/candlestick_infobar";

const CandleStick = React.memo(
  ({
    intravals,
    setIntravals,
    activeRange,
    setActiveRange,
    modaldata,
    productdata,
    locationdata,
  }: any) => {
    const [intraval, setIntraval] = useState<any>([]);
    const [candlestickDatas, setCandlestickDatas] = useState<any>([]);
    const [isLoading, setIsLoading] = useState(true);

    // var [isAPiCall, setIsAPiCall] = useState<any>(false);
    var isAPiCall = false;
    var [productType, setProductType] = useState<any>(
      "646ef042b2610ea0b07f3379"
    );
    const navigate = useNavigate();

    const { superChartData } = useAppSelector(
      (state: any) => state?.superChartResponse
    );

    // Info Bar Code Starts Here :::
    const stateRef = useRef<any>(null);
    const [selectedPoint, setSelectedPoint] = useState<any>(null);
    const [selectedButton, setSelectedButton] = useState("");
    // const { chartState, setChartState } = useContext(DashboardContext);
    var [candleInfobarData, setCandleInfobarData] = useState<any>({});

    let handleCandleChartClick = (
      event: any,
      chartContext: any,
      eventParams: any
    ) => {
      if (!superChartData?.dashboard?.airesults[eventParams?.dataPointIndex])
        return;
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
      const selectedData: any = {
        x: superChartData?.dashboard?.airesults[eventParams?.dataPointIndex]
          .timeStamp,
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

    useEffect(() => {
      setIsLoading(true);
      setIntraval(intravals);
      // console.log("activeRange", activeRange);
      if (
        activeRange === "1W" &&
        (intravals === "1 day" || intravals === "8 hours")
      ) {
        // console.log("1w");
        getDataCandleStick();
      }

      //yearly
      if (
        activeRange == "1Y" &&
        (intravals == "1 week" || intravals == "1 month")
      ) {
        // console.log("1y");
        getDataCandleStick();
      }
      //Monthly Based
      if (
        activeRange == "1M" &&
        (intravals == "1 week" || intravals == "1 day")
      ) {
        // console.log("1m");
        getDataCandleStick();
      }

      if (
        activeRange == "1D" &&
        (intravals == "1 hour" ||
          intravals == "8 hours" ||
          intravals == "10" ||
          intravals == "20" ||
          intravals == "30")
      ) {
        // console.log("1m");
        getDataCandleStick();
      }
    }, [intravals, activeRange]);

    const getDataCandleStick = useCallback(() => {
      // console.log("test");
      const now = moment();
      let fromDate, toDate;

      switch (activeRange) {
        case "1D":
          fromDate = moment().subtract(1, "day");
          toDate = now;
          break;
        case "1W":
          fromDate = moment().subtract(1, "week");
          toDate = now;
          break;
        case "1M":
          fromDate = moment().subtract(1, "month");
          toDate = now;
          break;
        case "3M":
          fromDate = moment().subtract(3, "month");
          toDate = now;
          break;
        case "1Y":
          fromDate = moment().subtract(1, "year");
          toDate = now;
          break;
        default:
          fromDate = now;
          toDate = now;
          break;
      }

      const convertedFromDate = convertToMomentFormat(fromDate, 3, 1);
      const convertedToDate = convertToMomentFormat(toDate, 3, 1);
      // console.log(modaldata, productdata, productdata);
      const requestObj = {
        fromDate: convertedFromDate,
        toDate: convertedToDate,
        // product: productType,
        linearPrediction: true,
        predictionAvg: true,
        timeSeries: activeRange,
        interval: intravals,
        modal: modaldata,
        // product: "646ef042b2610ea0b07f3379",
        product: productdata,
        location: locationdata,
      };

      axios
        .post(
          "http://localhost:8001/api/powerchart/getData/candleStick",
          requestObj
        )
        .then((response) => {
          isAPiCall = true;
          setCandlestickDatas(response?.data?.candleStickData);
          setIsLoading(false);
        });
    }, [activeRange, intravals, superChartData]);

    //   const [xAxisTicks, setXAxisTicks] = useState(12);

    //   const predictionData = superChartData?.dashboard?.airesults.map((data:any,i:any) =>
    //   // [
    //   //   data.timeStamp,
    //   //   data.prediction,
    //   // ]
    //   ({
    //     "x": data?.timeStamp,
    //     "y":  data?.prediction,

    //    })
    //   );
    //   const labResultData = superChartData?.dashboard?.airesults.map((data:any,i:any) =>
    //   // [
    //     // data.timeStamp,
    //     // data.target,
    //   // ]
    //   ({
    //     "x": data?.timeStamp,
    //     "y": data?.target,

    //    })
    //   );

    //   const thresholdData = superChartData?.dashboard?.airesults.map((data:any,i:any) =>

    //    ({
    //     "x": data?.timeStamp,
    //     "y": 98,

    //    })
    //   );

    //   const tickDataCount = Math.floor(
    //     superChartData?.dashboard?.airesults.length / 24
    //   );

    //   const xaxisData = superChartData?.dashboard?.airesults.map((data:any) =>
    //   new Date(data.timeStamp).getTime()
    // );

    // Chart Plotting Parameters Configuration is Here :::

    const superChartState: any = {
      series: [
        { types: "candlestick", name: "Candlestick", data: candlestickDatas },
      ],
      options: {
        chart: {
          toolbar: {
            show: true,
            position: "bottom",
            horizontalAlign: "center",
            tools: {
              selection: true,
              zoom: true,
              pan: true,
              reset: true,
              zoomin: true,
              zoomout: true,
              download: false,
            },
          },
          animations: {
            enabled: false,
          },
          id: "LineGraph",
          // events: {
          //   click: (event: any, chartContext: any, eventParams: any) =>
          //     handleCandleChartClick(event, chartContext, eventParams),
          // },
        },
        marker: {
          size: 0,
        },
        tooltip: {
          enabled: true,
          followCursor: true,
          shared: true,
          intersect: false,
          // onDatasetHover: {
          //   highlightDataSeries: true,
          // },
          // theme: "dark",
          position: "topRight",

          x: {
            show: false,
          },
          y: { show: true },
          custom: function ({ series, seriesIndex, dataPointIndex, w }: any) {
            if (
              candlestickDatas &&
              candlestickDatas.length > 0 &&
              dataPointIndex >= 0 &&
              dataPointIndex < candlestickDatas.length
            ) {
              var data = w.globals.initialSeries[0]?.data[dataPointIndex];
              setCandleInfobarData(data);
              candleInfobarData = data;
              // var high = w.globals.initialSeries[0]?.data[dataPointIndex]?.high;
              // var low = w.globals.initialSeries[0]?.data[dataPointIndex]?.low;
              // var open = w.globals.initialSeries[0]?.data[dataPointIndex]?.open;
              // var close = w.globals.initialSeries[0]?.data[dataPointIndex]?.close;
              // var range = w.globals.initialSeries[0]?.data[dataPointIndex]?.range;
              // var threshold = w.globals.initialSeries[2].data[dataPointIndex]?.y;

              var high = data?.high.toFixed(2);
              var low = data?.low.toFixed(2);
              var open = data?.open.toFixed(2);
              var close = data?.close.toFixed(2);
              var range = data?.range;

              return (
                '<div  style="padding:2px;">' +
                '<p style=";"><b>Date</b>: ' +
                range +
                "</p>" +
                "<p><b>High</b>: " +
                high +
                "</p>" +
                "<p><b>Low</b>: " +
                low +
                "</p>" +
                "<p><b>Open</b>: " +
                open +
                "</p>" +
                "<p><b>Close</b>: " +
                close +
                "</ps>" +
                "</div>"
              );
            } else {
              return ""; // Return empty string or a message indicating no data available
            }
          },
        },
        colors: ["#EA642B", "#0B3B2D", "#EA2B2B"],
        dataLabels: {
          enabled: false,
          // offsetX: 0,
          // offsetY: 13,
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
              show: true,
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
          tickAmount: 4,
          tooltip: {
            enabled: true,
            style: {
              color: "#EA642B",
            },
          },
          // categories: xaxisData,
          // labels: {
          //   rotate: -45,
          //   // style: {
          //   //   fontSize: '40px', // Adjust the font size value as needed
          //   // },
          //   rotateAlways: true,
          //   rotateFormatter: (val: any) => {
          //     const date = new Date(val);
          //     return date.toLocaleDateString(); // Customize the label format as needed
          //   },
          // },
        },

        yaxis: {
          max: superChartData.dashboard.high + 1,
          min: superChartData.dashboard.low - 1,
          tickAmount: 8,
          opposite: true,
          crosshairs: {
            show: true,
            position: "back",
          },
          labels: {
            formatter: (val: any) => {
              return val?.toFixed(2) + " PPM";
            },
            // offsetY: 5 ,
          },
        },
        legend: {
          position: "bottom",
          horizontalAlign: "right",
          offsetX: 0,
          offsetY: 15,
          height: 40,
          onItemClick: {
            toggleDataSeries: true,
          },
        },
        plotOptions: {
          candlestick: {
            colors: {
              upward: "#43A047",
              downward: "#B72C00",
            },
            wick: {
              useFillColor: true,
            },
            rangeBarWidth: 2,
          },
        },
      },
    }; // chartState Ends Here :::
    stateRef.current = superChartState;

    const superChartOptions = React.useMemo(
      () => superChartState?.options,
      [superChartState?.options]
    );

    const chartSeries = React.useMemo(
      () =>
        superChartState?.series.map((series: any) => ({
          ...series,
          type: series.types === "candlestick" ? "candlestick" : "line",
        })),
      [superChartState?.series]
    );

    return (
      <>
        {/* InfoBar HTML Code Starts Here ::: */}
        {selectedPoint && (
          <CandleStickInfoBar
            selectedData={selectedPoint}
            candleInfobarData={candleInfobarData}
            setCandleInfobarData={setCandleInfobarData}
            hideInfobar={() => {
              setSelectedPoint(null);
            }}
          />
        )}
        {/* InfoBar HTML Code Ends Here ::: */}
        <div className="CS_Chart">
          <Row>
            <Col span={24}>
              <div id="chart" style={{ marginLeft: "30px" }}>
                {isLoading ? (
                  <div className="loader-container spinner">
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
                      width={80}
                    />
                  </div>
                ) : (
                  <p></p>
                )}
                {/* <ReactApexChart
                options={superChartOptions}
                series={chartSeries}
                type="line"
                width={1550}
                height={700}
                
              /> */}

                {candlestickDatas.length > 0 ? ( // Check if candlestickDatas has data
                  <ReactApexChart
                    options={superChartOptions}
                    series={chartSeries}
                    type="line"
                    width={"100%"}
                    height={550}
                  />
                ) : (
                  <p>No data available</p> // Display a message if no data
                )}

                <p className="copyrightSuperChartCandle">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="7"
                        y="4"
                        width="10"
                        height="16"
                        rx="2"
                        fill="#43A047"
                      />
                    </svg>
                  </span>
                  <span style={{ marginRight: "18px" }}>
                    Opening value is higher than the closing value
                  </span>
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="7"
                        y="4"
                        width="10"
                        height="16"
                        rx="2"
                        fill="#B72C00"
                      />
                    </svg>
                  </span>
                  <span>Closing value is lower than the opening value</span>
                </p>
              </div>
            </Col>
          </Row>
        </div>
      </>
    );
  }
);

export default CandleStick;
