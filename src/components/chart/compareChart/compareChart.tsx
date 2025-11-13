/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import React, { Component, useEffect, useRef, useState } from "react";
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
import "./compareChart.scss";
import "apexcharts/dist/apexcharts.css";

import plusIcon from "./../../../assets/images/plus.png";
import minusIcon from "./../../../assets/images/minus.png";
import { ApexOptions, getChartByID } from "apexcharts";
import ApexCharts from "apexcharts";
import { FALSE } from "sass";

// Getting the Response Data from Redux Slice

const CompareChart = ({
  startDateRange,
  setStartDateRange,
  setLastDateRange,
  lastDateRange,
}: any) => {
  const chartRef1 = useRef<any>(null);
  const chartRef2 = useRef<any>(null);

  const [startDateRangeNew, setStartDateRangeNew] = useState<any>([]);
  const [lastDateRangeNew, setLastDateRangeNew] = useState<any>([]);
  const { compareChartData } = useAppSelector(
    (state: any) => state?.superChartResponse
  );

  const { superChartData } = useAppSelector(
    (state: any) => state?.superChartResponse
  );

  useEffect(() => {}, [superChartData, compareChartData]);
  useEffect(() => {
    if (
      superChartData &&
      Object.keys(superChartData).length !== 0 &&
      compareChartData &&
      Object.keys(compareChartData).length !== 0
    ) {
      const jsonDataSample = {
        chart1: {
          series1: superChartData?.dashboard?.airesults.map(
            (i: any, value: any) => ({
              x: i?.timeStamp,
              y: i?.prediction,
            })
          ),

          series2: superChartData?.dashboard?.airesults.map(
            (i: any, value: any) => ({
              x: i?.timeStamp,
              y: i?.target,
            })
          ),
        },
        chart2: {
          series1: compareChartData?.dashboard?.airesults.map(
            (i: any, value: any) => ({
              x: i?.timeStamp,
              y: i?.prediction,
            })
          ),

          series2: compareChartData?.dashboard?.airesults.map(
            (i: any, value: any) => ({
              x: i?.timeStamp,
              y: i?.target,
            })
          ),
        },
      };

      // console.log(
      //   compareChartData,
      //   superChartData?.dashboard?.airesults.map((i: any) =>
      //     new Date(i?.timeStamp).getTime()
      //   ),
      //   jsonDataSample
      // );

      const renderCharts = () => {
        const chart1Options: ApexOptions = {
          chart: {
            animations: { enabled: false },
            id: "chart1",
            group: "social",
            height: 250,
            width: "100%",
            toolbar: {
              show: true,
              tools: {
                zoom: true,
                selection: true,
                zoomin: true,
                zoomout: true,
                pan: true,
                reset: true,
                download: false,
              },
            },
          },
          colors: ["#EA642B", "#0B3B2D"],
          xaxis: {
            type: "datetime",
            // labels: {
            //   rotate: -45,
            //   style: {
            //     fontSize: '40px', // Adjust the font size value as needed
            //   },
            //   rotateAlways: true,
            // }
          },
          yaxis: {
            opposite: true,
            tickAmount: 6,
            max: superChartData.dashboard.high + 1,
            min: superChartData.dashboard.low - 1,
            labels: {
              formatter: (val: any) => {
                return val?.toFixed(2) + " PPM";
              },
            },
          },
          series: [
            { name: "Prediction", data: jsonDataSample?.chart1?.series1 },
            { name: "Lab Result", data: jsonDataSample?.chart1?.series2 },
          ],
          // markers: { size: 1 },
          tooltip: {
            enabled: true,
            marker: {
              show: true,
            },
            x: {
              show: false,
            },
          },
          legend: {
            position: "bottom",
            horizontalAlign: "right",
            offsetX: 0,
            offsetY: 15,
            height: 40,
            onItemClick: { toggleDataSeries: true },
          },
          stroke: {
            width: [3, 3],
            curve: ["smooth", "straight"],
            dashArray: [0, 0, 5, 0],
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
        };
        const chart2Options: ApexOptions = {
          chart: {
            animations: { enabled: false },
            id: "chart2",
            group: "social",
            height: 250,
            width: "100%",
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
          },
          colors: ["#EA642B", "#0B3B2D"],
          xaxis: {
            type: "datetime",
            // labels: {
            //   rotate: -45,
            //   rotateAlways: true,
            // }
          },
          yaxis: {
            opposite: true,
            tickAmount: 6,
            max: compareChartData?.dashboard?.high + 1,
            min: compareChartData?.dashboard?.low - 1,
            labels: {
              formatter: (val: any) => {
                return val?.toFixed(2) + " PPM";
              },
            },
          },
          series: [
            { name: "Prediction", data: jsonDataSample?.chart2.series1 },
            { name: "Lab Result", data: jsonDataSample?.chart2.series2 },
          ],
          // markers: { size: 1 },
          tooltip: {
            enabled: true,
            onDatasetHover: {
              highlightDataSeries: true,
            },
            marker: {
              show: true,
            },
            x: {
              show: false,
            },
          },
          legend: {
            position: "bottom",
            horizontalAlign: "right",
            offsetX: 0,
            offsetY: 15,
            height: 40,
            onItemClick: { toggleDataSeries: true },
          },
          stroke: {
            width: [3, 3],
            curve: ["smooth", "straight"],
            dashArray: [0, 0, 5, 0],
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
        };
        if (chartRef1.current) {
          chartRef1.current.destroy();
        }
        if (chartRef2.current) {
          chartRef2.current.destroy();
        }
        chartRef1.current = new ApexCharts(
          document.getElementById("chart1"),
          chart1Options
        );
        chartRef1.current.render();
        chartRef2.current = new ApexCharts(
          document.getElementById("chart2"),
          chart2Options
        );
        chartRef2.current.render();
      };

      renderCharts();

      setLastDateRangeNew(startDateRange);
      setStartDateRangeNew(lastDateRange);
      // console.log(
      //   startDateRange,
      //   setStartDateRange,
      //   setLastDateRange,
      //   lastDateRange
      // );
    }
  }, [
    startDateRange,
    setStartDateRange,
    setLastDateRange,
    lastDateRange,
    superChartData,
    compareChartData,
  ]);

  return (
    <div className="synced-chart-container">
      {" "}
      {superChartData && Object.keys(superChartData).length === 0 ? (
        "No data available"
      ) : (
        <div className="chart-container">
          {" "}
          <div className="legend-container">
            {" "}
            <span className="legend"></span>{" "}
            <span className="date-range-data">
              {" "}
              {lastDateRangeNew.length > 0
                ? lastDateRangeNew[0]?.startDate.toLocaleDateString()
                : ""}{" "}
              -{" "}
              {lastDateRangeNew.length > 0
                ? lastDateRangeNew[0]?.endDate.toLocaleDateString()
                : ""}{" "}
            </span>{" "}
          </div>{" "}
          <div id="chart1" className="chart"></div>
        </div>
      )}
      {compareChartData && Object.keys(compareChartData).length === 0 ? (
        "No data available"
      ) : (
        <div className="chart-container">
          {" "}
          <div className="legend-container">
            {" "}
            <span className="legend"></span>{" "}
            <span className="date-range-data">
              {" "}
              {startDateRangeNew.length > 0
                ? startDateRangeNew[0]?.startDate.toLocaleDateString()
                : ""}{" "}
              -{" "}
              {startDateRangeNew.length > 0
                ? startDateRangeNew[0]?.endDate.toLocaleDateString()
                : ""}{" "}
            </span>{" "}
          </div>{" "}
          <div id="chart2" className="chart"></div>
        </div>
      )}
    </div>
  );
};
export default CompareChart;
