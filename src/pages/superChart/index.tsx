/* eslint-disable eqeqeq */
/* eslint-disable no-useless-concat */
/* eslint-disable @typescript-eslint/no-redeclare */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */

import "./superchart.scss";
import "./../../../src/styles.scss";
import React, { Component, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  getCompareChartData,
  getSuperChartData,
} from "../../redux/superchart_slice";
import LineChart from "../../components/chart/line_chart/line_chart";
import { Col, Row } from "antd";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import { Calendar } from "react-date-range";
import riskDistribution from "../../assets/images/risk_grey_icon.png";
import compareModel from "../../assets/images/compare_grey_icon.png";
import SCToolsDropdown from "../../components/chart/superChart_Tools/sc_tools_dropdown";
import CompareChart from "../../components/chart/compareChart/compareChart";
import { Button, Modal, Form, DatePicker, Input } from "antd";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import moment from "moment";
import tickIcon from "../../assets/images/tick.png";
import AxisControl from "../../components/chart/axis_control/axis_control";
import ExportChartPdf from "../../components/chart/export_chart_pdf/export_chart_pdf";
import axios from "axios";
import { jsPDF } from "jspdf";
import blackCalendar from "../../assets/images/BlackCalendar.svg";
// import calenderIcon from "../../assets/images/calendarGreen.png";
// import calendarDefaultIcon from "../../assets/images/calendarDefaultIcon.png";
import TitleComponent from "./title/TitleComponent";
import ChartContext from "./ChartContext";
import { Checkbox } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import SCIntervalDropdown from "../../components/chart/superChart_Tools/sc_interval_dropdown";
import { Popover } from "antd";
import tool from "../../assets/images/tool.svg";
import tools_expand from "../../assets/images/tool_expand.svg";
import selectDown from "../../assets/images/select_down.svg";
import selectUp from "../../assets/images/select_up.svg";
import SCIntervalItem from "./../../components/chart/superChart_Tools/sc_tools_item/sc_interval_item";
import interval from "../../assets/images/interval.svg";
import interval_expand from "../../assets/images/interval_expand.svg";
import CandleStick from "../../components/chart/line_chart/candleStick";
import { ToolsContext } from "../../contexts/ToolsContext";
import { CompareChartContext } from "../../contexts/CompareChartContext";
import { convertToMomentFormat } from "../../shared/dateConvert";
import { ExperimentOutlined } from "@ant-design/icons";
import logoPdf from "../../assets/images/logo-pdf.jpg";
import html2canvas from "html2canvas";
import info from "../../assets/images/info.svg";
import closeIcon from "../../assets/images/closeIcon2.svg";
import { useLocation } from "react-router-dom";

const toolsData = [
  {
    name: "Moving Average",
    description: "The Moving Average is Lab Result Based.",
    id: "movingAverage",
    isActive: false,
  },
  {
    name: "Show Confidence Line",
    description:
      "A way of visualizing uncertainty in summary points plotted in a graph",
    id: "showConfidenceLine",
    isActive: false,
  },
  {
    name: "Highlight Risk Areas",
    description: "",
    id: "highlighRiskAreas",
    isActive: false,
  },
  {
    name: "Show Data in Clipping Circuit View",
    description: "Clipping is when a signal has its extreme values suppressed",
    id: "showDataClipping",
    isActive: false,
  },
  // {
  //   name: "Show Comments",
  //   description: "",
  //   id: "showComments",
  //   isActive: false,
  // },
];

const SuperChart = () => {
  const location = useLocation();
  let myDefaultRange = location?.state?.selectedRange;
  const [defaultState, setDefaultState] = useState(myDefaultRange);
  var routedFromDate: any;
  var routedToDate: any;

  const { MonthPicker } = DatePicker;
  const [superChartGraphType, setSuperChartGraphType] = useState("line");
  var [checkFromDate, setCheckFromDate] = useState(true);
  var [checkToDate, setCheckToDate] = useState(true);
  var [productType, setProductType] = useState<any>("");
  var [initialFromDate, setInitialFromDate] = useState<any>(
    moment()
      .subtract(1, "day")
      .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
      .toLocaleString()
  );
  var [initialToDate, setInitialToDate] = useState<any>(
    moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]").toLocaleString()
  );
  var pdfFetch: any;
  var [firstFromDate, setFirstFromDate] = useState<any>("");
  var [firstToDate, setFirstToDate] = useState<any>("");
  var [secondFromDate, setSecondFromDate] = useState<any>("");
  var [secondToDate, setSecondToDate] = useState<any>("");
  var [tabsArraySC, setTabsArraySC] = useState<any>([] || null);
  const [openPopover, setOpenPopover] = useState(false);
  const [toolData, setToolData] = useState<any>(toolsData);
  const dispatch = useAppDispatch();
  // const [activeRange, setActiveRange] = useState("1D");
  const [activeRange, setActiveRange] = useState(
    location?.state?.selectedRange || undefined
      ? location?.state?.selectedRange
      : "1D"
  );
  const [catchAxisRange, setCatchAxisRange] = useState("");
  var [catchDate, setCatchDate] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [axisControlFlag, setAxisControlFlag] = useState("");
  const [makeAxisDisabled, setMakeAxisDisabled] = useState("no");
  const [makeDateCompareDisabled, setMakeDateCompareDisabled] = useState("no");
  const [compareChart, setCompareChart] = useState(false);
  const [candleChart, setCandleChart] = useState(false);
  var [tabsArraySC, setTabsArraySC] = useState<any>([] || null);
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [showSecondDatePicker, setShowSecondDatePicker] = useState(false);
  const [endDateSecondDatePicker, setEndDateSecondDatePicker] = useState<any>(
    [] || null
  );
  const [intravals, setIntravals] = useState<any>("");
  const [showDateComparison, setShowDateComparison] = useState(false);
  const [startDateRange, setStartDateRange] = useState<any>([] || null);
  const [lastDateRange, setLastDateRange] = useState<any>([] || null);
  const [activeTab, setActiveTab] = useState("Boiler");

  const { locationData, testTypeData, tabsData } = useAppSelector(
    (state: any) => state?.dashboardResponse
  );

  // Request Params :::
  const requestObj2 = {};
  const requestObj = {
    fromDate: checkFromDate ? initialFromDate : firstFromDate,
    toDate: checkToDate ? initialToDate : firstToDate,
    // product: productType,
    // product: "646ef042b2610ea0b07f3379",
    // setProductType(initialProductType);
    modal: productType,
    // product: "646ef042b2610ea0b07f3379",
    product: testTypeData,
    location: locationData,
    linearPrediction: true,
    predictionAvg: true,
  };

  // Dynamic :::
  const tabsobj = {
    location: locationData,
    testType: testTypeData,
  };

  // Static :::
  // const tabsobj = {
  //   location: "64608c404f52c1ebc24ae53e",
  //   testType: "6486abc516aeb03eb187837c",
  // };
  const toggleChecked = () => {
    setChecked(!checked);
  };

  const toggleDisable = () => {
    setDisabled(!disabled);
  };

  const onChange = (e: CheckboxChangeEvent) => {
    // console.log("checked = ", e.target.checked);
    setChecked(e.target.checked);
    setShowSecondDatePicker(e.target.checked);
    setShowDateComparison(e.target.checked);
  };

  const changeProductType = (e: any) => {
    // console.log("Super Chart @@@ --- " + e);
    setProductType(e);
    productType = e;
    // console.log("superChartItems >>>>>>>>>>> ", superChartItems);

    const activeTabLabel = tabsArraySC.find((tab: any) => tab.key === e)?.label;

    setActiveTab(activeTabLabel || "");
    // console.log(" @@@@@@@@@>>>> ", activeTabLabel, e);
  };

  const handleIntervalSelect = (value: string) => {
    // console.log("Selected interval:", value);
    setIntravals(value);
    setCandleChart(true);
    handleOpenChange(false);
    setOpenPopover(false);
  };
  const label = `${checked ? "Checked" : "Unchecked"}-${
    disabled ? "Disabled" : "Enabled"
  }`;

  const { superChartData } = useAppSelector(
    (state) => state.superChartResponse
  );
  // const { tabsData } = useAppSelector((state: any) => state.dashboardResponse);
  const openToolsOption = (newOpen: boolean) => {
    setOpenPopover(newOpen);
  };
  const superChartItems: TabsProps["items"] = tabsArraySC;
  const [superChartState, setSuperChartState] = useState({
    series: [],
    options: {
      xaxis: {
        type: "datetime",
        categories: superChartData?.dashboard?.airesults.map(
          (i: any) => i.timeStamp
        ),
      },
    },
  });
  const handleOpenChange = (newOpen: boolean) => {
    // console.log(newOpen);
    setOpenPopover(newOpen);
  };

  const pdfDate = moment().format("YYYY/MM/DD").toLocaleString();

  const onClickExportPdf = (props: any, pdfCheck: any) => {
    // console.log("PDF Download Clicked --- ", props, pdfCheck);
    let pdfObj = {
      fromDate: props.val1,
      toDate: props.val2,
      // product: productType,
      // product: "646ef042b2610ea0b07f3379",
      modal: productType,
      // product: "646ef042b2610ea0b07f3379",
      product: testTypeData,
      location: locationData,
      linearPrediction: true,
      predictionAvg: true,
    };

    // console.log("PDF Request Params >>> ", pdfObj);
    // getSuperChartDetailsPdf(pdfObj);
    if (pdfCheck) {
      setCandleChart(false);
      setCompareChart(false);
      setDateRange("Date");
      setActiveRange("");

      axios
        .post("http://localhost:8001/api/powerchart/getData", pdfObj)
        .then((response) => {
          // console.log("Before Dispatch >>> ", pdfFetch);
          dispatch(getSuperChartData(response.data));
          pdfFetch = response?.data;
          // console.log("After Dispatch >>> ", pdfFetch);

          if (pdfFetch) {
            const timer = setTimeout(() => {
              // console.log("Download PDF Called");
              downloadPDF(pdfFetch, "LineGraph");
            }, 2000);
          }
        });
    } else {
      downloadPDF(pdfFetch, "LineGraph");
    }
  };
  async function downloadPDF(data: any, chartId: any) {
    // console.log(
    //   "@@@@@@@@@@@@@",
    //   window.Apex._chartInstances,
    //   window.Apex._chartInstances.length
    // );

    var chartInstance = window.Apex._chartInstances.find(
      (chart: any) => chart.id === chartId
    );
    if (window.Apex._chartInstances.length == 1) {
      const canvasPromises = window.Apex._chartInstances.map(
        async (chartId: any) => {
          // console.log("chartId", chartId);
          const chartContainer = document.getElementById("chart");
          if (!chartContainer) return null;
          const canvas = await html2canvas(chartContainer);
          return canvas;
        }
      );

      const canvases = await Promise.all(canvasPromises);
      const pdf = new jsPDF({ orientation: "landscape" });
      let yOffset = 20;
      canvases.forEach((canvas: any) => {
        const imageData = canvas.toDataURL("image/jpeg", 1.0);
        const imageWidth = 290;
        const imageHeight = 120;
        pdf.addImage(imageData, "JPEG", 0, yOffset, imageWidth, imageHeight);
        yOffset += imageHeight + 10; // Adjust the spacing between charts
      });

      pdf.setFontSize(14);
      pdf.setTextColor(0, 87, 14);
      pdf.text(`${activeTab}`, 4, 10);

      pdf.setFontSize(14);
      pdf.setTextColor(242, 244, 248);
      pdf.text(`|`, 18, 10);

      pdf.setFontSize(14);
      pdf.setTextColor(43, 43, 43);
      pdf.text(`Model 1`, 21, 10);

      pdf.setFontSize(12);
      pdf.setTextColor(87, 102, 130);
      pdf.text(`${pdfDate}`, 4, 17);

      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.addImage(logoPdf, "JPG", 4, 150, 5, 5);
      pdf.text(" Chemical Suites ", 9, 154);
      pdf.save("SuperChart.pdf");
    } else {
      const canvasPromises = window.Apex._chartInstances.map(
        async (chartId: any) => {
          // console.log("chartId", chartId);
          const chartContainer = document.getElementById(chartId.id);
          if (!chartContainer) return null;

          const canvas = await html2canvas(chartContainer);
          return canvas;
        }
      );

      const canvases = await Promise.all(canvasPromises);
      const pdf = new jsPDF({ orientation: "landscape" });

      let yOffset = 10;
      canvases.forEach((canvas: any) => {
        const imageData = canvas.toDataURL("image/jpeg", 1.0);
        const imageWidth = 290;
        const imageHeight = 80;
        pdf.addImage(imageData, "JPEG", 0, yOffset, imageWidth, imageHeight);
        yOffset += imageHeight + 10; // Adjust the spacing between charts
      });

      // pdf.setFontSize(16);
      // pdf.addImage(logoPdf, "JPG", 2, 6, 8, 8);
      // pdf.text("Chemical Suites | " + `${activeTab}`, 12, 12);
      // pdf.text("Date - " + `${pdfDate}`, 12, 20);
      // pdf.save("SuperChart.pdf");
      pdf.setFontSize(14);
      pdf.setTextColor(0, 87, 14);
      pdf.text(`${activeTab}`, 4, 8);

      pdf.setFontSize(14);
      pdf.setTextColor(242, 244, 248);
      pdf.text(`|`, 18, 8);

      pdf.setFontSize(14);
      pdf.setTextColor(43, 43, 43);
      pdf.text(`Model 1`, 21, 8);

      pdf.setFontSize(12);
      pdf.setTextColor(87, 102, 130);
      pdf.text(`${pdfDate}`, 4, 14);

      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.addImage(logoPdf, "JPG", 4, 170, 5, 5);
      pdf.text(" Chemical Suites ", 9, 174);
      pdf.save("Compare_SuperChart.pdf");
    }
  }

  const [firstInputBorderColor, setFirstInputBorderColor] = useState("grey");
  const [secondInputBorderColor, setSecondInputBorderColor] = useState("grey");
  const handleTimeRangeClick = (range: string) => {
    setDefaultState("");
    // console.log(range);
    setActiveRange(range);
    setDateRange("");
    setCompareChart(false);
    setCandleChart(false);
    setIntravals("");
    setAxisControlFlag("");
    updateDateRange(range);
    // window.Apex._chartInstances = [];
  };

  // 1D, 1W, 1M, 1Y -- API Calling :::
  const updateDateRange = (range: string) => {
    const now = moment();
    let fromDate, toDate;

    switch (range) {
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
    setCheckFromDate(true);
    setCheckToDate(true);
    // checkFromDate = true;
    // checkToDate = true;
    // console.log("Day Week Month Series --- ", fromDate, toDate);
    const convertedFromDate = convertToMomentFormat(fromDate, 3);
    const convertedToDate = convertToMomentFormat(toDate, 3);

    // console.log("Day Week Month:FromDate-", convertedFromDate);
    // console.log("Day Week Month:ToDate-", convertedToDate);
    setInitialFromDate(convertedFromDate);
    initialFromDate = convertedFromDate;
    setInitialToDate(convertedToDate);
    initialToDate = convertedToDate;
  };
  const [selectedToDates, setSelectedToDates] = useState([
    { startDate: new Date(), endDate: new Date(), key: "selection" },
  ]);
  let [selectedFromDates, setSelectedFromDates] = useState([
    { startDate: new Date(), endDate: new Date(), key: "selection" },
  ]);
  const handleDateChangeTo = (ranges: any) => {
    let { startDate, endDate } = ranges.selection;
    // console.log(startDate, endDate);

    endDate = moment(endDate);
    if (endDate) {
      const duration = moment.duration(endDate.diff(startDate));
      const days = duration.asDays();
      const newEndDate = moment(startDate).add(days, "days");
      // console.log(days, newEndDate, duration);
      setEndDateSecondDatePicker(days);

      const updateSelectedFromDates = {
        ...selectedFromDates[0],
        startDate: new Date(),
        endDate: new Date(),
      };

      setSelectedFromDates([updateSelectedFromDates]);
    }
    setSelectedToDates([ranges.selection]);
    setFirstInputBorderColor("#007C58");
  };
  const handleDateChangeFrom = (ranges: any) => {
    // console.log(ranges.selection, endDateSecondDatePicker);
    let { startDate } = ranges.selection;
    const endDate = moment(startDate)
      .add(endDateSecondDatePicker, "days")
      .toDate();
    const updatedates = { ...ranges.selection, startDate, endDate };
    setSelectedFromDates([updatedates]);
    setSecondInputBorderColor("#1467E4");
  };
  const handleRangeFocusChange = (focusedRange: any) => {
    // console.log(focusedRange);
  };
  const getEnabledIntervals = () => {
    switch (activeRange) {
      case "1D":
        return ["10", "20", "30", "1 hour", "8 hours"];
      case "1W":
        return ["1 day", "8 hours"];
      case "1M":
        return ["1 week", "1 day"];
      case "1Y":
        return ["1 month", "1 week"];
      default:
        return [];
    }
  };
  const intervalData = [
    {
      name: "10 mins",
      value: "10",
      disabled: !getEnabledIntervals().includes("10"),
    },
    {
      name: "20 mins",
      value: "20",
      disabled: !getEnabledIntervals().includes("20"),
    },
    {
      name: "30 mins",
      value: "30",
      disabled: !getEnabledIntervals().includes("30"),
    },
    {
      name: "1 hour",
      value: "1 hour",
      disabled: !getEnabledIntervals().includes("1 hour"),
    },
    {
      name: "8 hours",
      value: "8 hours",
      disabled: !getEnabledIntervals().includes("8 hours"),
    },
    {
      name: "1 day",
      value: "1 day",
      disabled: !getEnabledIntervals().includes("1 day"),
    },
    {
      name: "1 week",
      value: "1 week",
      disabled: !getEnabledIntervals().includes("1 week"),
    },
    {
      name: "1 month",
      value: "1 month",
      disabled: !getEnabledIntervals().includes("1 month"),
    },
  ];
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showCalendar = () => {
    handleReset();
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleOk = () => {
    setMakeAxisDisabled("yes");
    clearActiveClass();
    // console.log("Date Compare >>> ", selectedToDates, selectedFromDates);
    // console.log("Active Range >>> ", activeRange);
    setCatchDate(activeRange);
    catchDate = activeRange;
    setDateRange("Date");
    setActiveRange("");
    // Perform necessary actions with selectedDates
    setLastDateRange(selectedFromDates);
    setStartDateRange(selectedToDates);
    if (!checked) {
      // Single Chart
      setCandleChart(false);
      setCompareChart(false);

      // 1st Calendar :::
      let firstFrom = selectedToDates[0].startDate;
      let firstTo = selectedToDates[0].endDate;
      // console.log("firstFrom ", firstFrom);
      // console.log("firstTo ", firstTo);
      let convertFirstFromDate: any;
      let convertedFirstToDate: any;

      if (new Date(firstFrom) < new Date(firstTo)) {
        // firstFrom is earlier than firstTo
        // console.log("firstFrom is earlier than firstTo");
        convertFirstFromDate = convertToMomentFormat(firstFrom, 3, 1);
        convertedFirstToDate = convertToMomentFormat(firstTo, 26, 59);
      } else if (new Date(firstFrom) < new Date(firstTo)) {
        // firstFrom is later than firstTo
        // console.log("firstFrom is later than firstTo");
        convertFirstFromDate = convertToMomentFormat(firstFrom, 3, 1);
        convertedFirstToDate = convertToMomentFormat(firstTo, 26, 59);
      } else {
        // firstFrom and firstTo are equal
        // console.log("firstFrom and firstTo are equal");
        convertFirstFromDate = convertToMomentFormat(firstFrom, -23, 0);
        convertedFirstToDate = convertToMomentFormat(firstTo, 0, 1);
      }

      // console.log("convertedFirstFromDate >>> ", convertFirstFromDate);
      // console.log("convertedFirstToDate >>> ", convertedFirstToDate);
      setFirstFromDate(convertFirstFromDate);
      setFirstToDate(convertedFirstToDate);
      setCheckFromDate(false);
      setCheckToDate(false);
    } else {
      // Double Chart
      setCheckFromDate(false);
      setCheckToDate(false);

      // console.log(checkFromDate);
      setCompareChart(true);
      // getSuperChartDetails();

      let firstFrom = selectedToDates[0].startDate;
      let firstTo = selectedToDates[0].endDate;
      // 2nd Calendar :::
      let secondFrom = selectedFromDates[0].startDate;
      let secondTo = selectedFromDates[0].endDate;
      // console.log("secondFrom ", secondFrom);
      // console.log("secondTo ", secondTo);
      // console.log("firstFrom ", firstFrom);
      // console.log("firstTo ", firstTo);
      let convertFirstFromDate: any;
      let convertedFirstToDate: any;
      let convertedSecondFromDate: any;
      let convertedSecondToDate: any;

      if (new Date(firstFrom) < new Date(firstTo)) {
        // firstFrom is earlier than firstTo
        // console.log("firstFrom is earlier than firstTo");
        convertFirstFromDate = convertToMomentFormat(firstFrom, 3, 1);
        convertedFirstToDate = convertToMomentFormat(firstTo, 26, 59);
      } else if (new Date(firstFrom) < new Date(firstTo)) {
        // firstFrom is later than firstTo
        // console.log("firstFrom is later than firstTo");
        convertFirstFromDate = convertToMomentFormat(firstFrom, 3, 1);
        convertedFirstToDate = convertToMomentFormat(firstTo, 26, 59);
      } else {
        // firstFrom and firstTo are equal
        // console.log("firstFrom and firstTo are equal");
        convertFirstFromDate = convertToMomentFormat(firstFrom, -23, 0);
        convertedFirstToDate = convertToMomentFormat(firstTo, 0, 1);
      }

      // const convertFirstFromDate = convertToMomentFormat(firstFrom,3,1);
      // const convertedFirstToDate = convertToMomentFormat(firstTo,26,59);
      setFirstFromDate(convertFirstFromDate);
      setFirstToDate(convertedFirstToDate);

      if (new Date(secondFrom) < new Date(secondTo)) {
        // firstFrom is earlier than firstTo
        // console.log("firstFrom is earlier than firstTo");

        convertedSecondFromDate = convertToMomentFormat(secondFrom, 3, 1);
        convertedSecondToDate = convertToMomentFormat(secondTo, 26, 59);
      } else if (new Date(secondFrom) < new Date(secondTo)) {
        // firstFrom is later than firstTo
        // console.log("firstFrom is later than firstTo");

        convertedSecondFromDate = convertToMomentFormat(secondFrom, 3, 1);
        convertedSecondToDate = convertToMomentFormat(secondTo, 26, 59);
      } else {
        // firstFrom and firstTo are equal
        // console.log("firstFrom and firstTo are equal");
        convertedSecondFromDate = convertToMomentFormat(secondFrom, -23, 0);
        convertedSecondToDate = convertToMomentFormat(secondTo, 0, 1);
      }

      // console.log("convertSecondFromDate >>> ", convertedSecondFromDate);
      // console.log("convertedSecondToDate >>> ", convertedSecondToDate);
      setSecondFromDate(convertedSecondFromDate);
      setSecondToDate(convertedSecondToDate);
      secondFromDate = convertedSecondFromDate;
      secondToDate = convertedSecondToDate;

      const requestObj2 = {
        fromDate: secondFromDate,
        toDate: secondToDate,
        // product: productType,
        // product: "646ef042b2610ea0b07f3379",
        modal: productType,
        // product: "646ef042b2610ea0b07f3379",
        product: testTypeData,
        location: locationData,
        linearPrediction: true,
        predictionAvg: true,
      };
      const getSuperChartDetails2 = setTimeout(
        () =>
          axios
            .post("http://localhost:8001/api/powerchart/getData", requestObj2)
            .then((response) => dispatch(getCompareChartData(response.data))),
        1000
      );
    }
    setIntravals("");
    // console.log("Date Compare 1st Calendar >>> ", selectedToDates);
    // console.log("Date Compare 2nd Calendar >>> ", selectedFromDates);

    setIsModalVisible(false);
  };
  const handleDateChangeFromInpStr = (e: any) => {
    const newStartDate = moment(e.target.value, "MM/DD/YYYY").toDate();
    const newSelectedFromDates = [
      { ...selectedFromDates[0], startDate: newStartDate },
    ];
    setSelectedFromDates(newSelectedFromDates);
    setSecondInputBorderColor("grey");
  };
  const handleDateChangeFromInpEnd = (e: any) => {
    const newEndDate = moment(e.target.value, "MM/DD/YYYY").toDate();
    const newSelectedFromDates = [
      { ...selectedFromDates[0], endDate: newEndDate },
    ];
    setSelectedFromDates(newSelectedFromDates);
    setSecondInputBorderColor("grey");
  };
  const handleDateChangeToInpStr = (e: any) => {
    const newStartDate = moment(e.target.value, "MM/DD/YYYY").toDate();
    const newSelectedToDates = [
      { ...selectedToDates[0], startDate: newStartDate },
    ];
    setSelectedToDates(newSelectedToDates);
    setFirstInputBorderColor("green");
  };
  const handleDateChangeToInpEnd = (e: any) => {
    const newEndDate = moment(e.target.value, "MM/DD/YYYY").toDate();
    const newSelectedToDates = [{ ...selectedToDates[0], endDate: newEndDate }];
    setSelectedToDates(newSelectedToDates);
    setFirstInputBorderColor("green");
  };
  const handleReset = () => {
    // setSelectedToDates([
    //   { startDate: new Date(), endDate: new Date(), key: "selection" },
    // ]);
    // setSelectedFromDates([
    //   { startDate: new Date(), endDate: new Date(), key: "selection" },
    // ]);

    const updateSelectedFromDates = {
      ...selectedFromDates[0],
      startDate: new Date(),
      endDate: new Date(),
    };
    setEndDateSecondDatePicker(0);

    setSelectedToDates([updateSelectedFromDates]);
    setSelectedFromDates([updateSelectedFromDates]);
  };
  const [key, setKey] = useState(0);

  const handleCalendarClick = () => {
    setKey(key + 1);
  };
  const buttonClasses = {
    prevButton: "circle-border left-arrow",
    nextButton: "circle-border right-arrow",
  };
  const clearActiveClass = () => {
    setMakeDateCompareDisabled("no");
    setAxisControlFlag("");
    // console.log("Axis Values Restored - ", catchAxisRange);
    handleTimeRangeClick(catchAxisRange);
  };
  const clearDateRange = () => {
    setMakeAxisDisabled("no");
    // console.log("catchDate >>> ", catchDate);
    setDateRange("");
    handleTimeRangeClick(catchDate);
  };

  const changeActiveState = (id: any, active: any) => {
    // Clone the current toolData state.
    let newToolData = [...toolData];

    // Find the tool item with the given id and change its 'isActive' state.
    for (let tool of newToolData) {
      if (tool.id === id) {
        tool.isActive = active;
        break;
      }
    }

    // Update the state with the new tool data.
    setToolData(newToolData);
  };

  // API Calling Starts Here :::
  useEffect(() => {
    getAllTabs();
  }, []);
  const getAllTabs = () => {
    axios
      .post("http://localhost:8001/api/powerchart/getAllModels/", tabsobj)
      .then((response) => {
        setTabsArraySC(response?.data?.product);
        tabsArraySC = response?.data?.product;
        // console.log("Super Chart Tabs Array >>> ", response?.data?.product);

        let initialProductType = tabsArraySC[0]?.key;
        // console.log(
        //   "Super Chart Initial Product Type >>> ",
        //   initialProductType
        // );
        setProductType(initialProductType);
        productType = initialProductType;
      });
  };
  // const onUnmount = React.useRef();
  useEffect(() => {
    if (productType) {
      getSuperChartDetails();
    }
    // return () => {};
    // return () => onUnmount.current();
  }, [productType, initialFromDate, initialToDate, firstFromDate, firstToDate]);

  const getSuperChartDetails = () => {
    if (defaultState) {
      if (myDefaultRange == "1D") {
        routedFromDate = moment()
          .subtract(1, "day")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
        routedToDate = moment()
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
      }
      if (myDefaultRange == "1W") {
        routedFromDate = moment()
          .subtract(1, "week")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
        routedToDate = moment()
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
      }
      if (myDefaultRange == "1M") {
        routedFromDate = moment()
          .subtract(1, "month")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
        routedToDate = moment()
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString();
      }

      const newRequestObj = {
        ...requestObj,
        fromDate: routedFromDate,
        toDate: routedToDate,
      };
      if (activeRange !== "1Y") {
        axios
          .post("http://localhost:8001/api/powerchart/getData", newRequestObj)
          .then((response) => dispatch(getSuperChartData(response.data)));
      } else {
        axios
          .post(
            "http://localhost:8001/api/powerchart/getData/Yearly",
            newRequestObj
          )
          .then((response) => dispatch(getSuperChartData(response.data)));
      }
    } else {
      if (activeRange !== "1Y") {
        axios
          .post("http://localhost:8001/api/powerchart/getData", requestObj)
          .then((response) => dispatch(getSuperChartData(response.data)));
      } else {
        axios
          .post(
            "http://localhost:8001/api/powerchart/getData/Yearly",
            requestObj
          )
          .then((response) => dispatch(getSuperChartData(response.data)));
      }
    }
  };
  // API Calling Ends Here :::

  // JSX Code Starts Here :::
  return (
    <>
      <ChartContext.Provider value={{ superChartState, setSuperChartState }}>
        <ToolsContext.Provider
          value={{ toolData, setToolData, changeActiveState }}
        >
          <CompareChartContext.Provider
            value={{ compareChart, setCompareChart }}
          >
            <div className="superchart-main">
              <Modal
                title=""
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                className="date-picker-modal"
                footer={null}
              >
                <div className="date-picker">
                  <div className="date-picker-to">
                    <DateRangePicker
                      key={key}
                      ranges={selectedToDates}
                      onChange={handleDateChangeTo}
                      moveRangeOnFirstSelection={false}
                      months={1}
                      showDateDisplay={false}
                      weekdayDisplayFormat="EEEEE"
                      showPreview={false}
                      // rdrNextPrevButton={buttonClasses}
                      rangeColors={["#007C58"]}
                    />
                  </div>
                  {showSecondDatePicker && (
                    <div className="date-picker-from">
                      <DateRangePicker
                        ranges={selectedFromDates}
                        onChange={handleDateChangeFrom}
                        showPreview={true}
                        onRangeFocusChange={handleRangeFocusChange}
                        months={1}
                        showDateDisplay={false}
                        weekdayDisplayFormat="EEEEE"
                        rangeColors={["#1467E4"]}
                      />
                    </div>
                  )}
                  <div className="date-picker-input1">
                    <div className="date-picker-input">
                      <div className="date-picker-hdr">
                        <span className="date-picker-lbl">Date Range</span>
                        <span className="reset-button" onClick={handleReset}>
                          Reset
                        </span>
                      </div>

                      <div
                        className="first-Datepicker-field"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          marginTop: "5%",
                        }}
                      >
                        <div style={{ display: "flex", marginTop: "-4%" }}>
                          <div
                            style={{ display: "flex", flexDirection: "column" }}
                          >
                            <label className="input-label-datepciker">
                              From
                            </label>

                            <input
                              type="text"
                              className="to-input"
                              value={moment(
                                selectedToDates[0].startDate
                              ).format("MMM D - YYYY")}
                              onChange={handleDateChangeToInpStr}
                              style={{ borderColor: firstInputBorderColor }}
                            />
                          </div>
                          <div
                            style={{ display: "flex", flexDirection: "column" }}
                          >
                            <label className="input-label-datepciker">To</label>

                            <input
                              type="text"
                              className="to-input"
                              value={moment(selectedToDates[0].endDate).format(
                                "MMM D - YYYY"
                              )}
                              onChange={handleDateChangeToInpEnd}
                              style={{ borderColor: firstInputBorderColor }}
                            />
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <div
                          style={{
                            display: "flex",
                            gap: "15px",
                            marginBottom: "20px",
                            marginTop: "0px",
                          }}
                        >
                          <div
                            className={`checkbox${checked ? "-active" : ""}`}
                          >
                            <Checkbox
                              checked={checked}
                              className={`checkbox-inner${
                                checked ? "-active" : ""
                              }`}
                              disabled={disabled}
                              onChange={onChange}
                              style={{ width: "14px", height: "14px" }}
                            ></Checkbox>
                          </div>
                          <span className="compare">
                            Compare to a different date range
                          </span>
                        </div>
                        {showSecondDatePicker && (
                          <>
                            <div
                              style={{ display: "flex", marginTop: "5px" }}
                              className="second-Datepicker-field"
                            >
                              <div
                                style={{
                                  display: "flex",
                                  marginTop: "-15px",
                                  flexDirection: "column",
                                }}
                              >
                                <label className="input-label-datepciker">
                                  From
                                </label>

                                <input
                                  type="text"
                                  className="from-input date-picker-input-to"
                                  value={moment(
                                    selectedFromDates[0].startDate
                                  ).format("MMM D - YYYY")}
                                  onChange={handleDateChangeFromInpStr}
                                  style={{
                                    borderColor: secondInputBorderColor,
                                  }}
                                />
                              </div>
                              <div
                                style={{
                                  marginTop: "-15px",
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <label className="input-label-datepciker">
                                  To
                                </label>

                                <input
                                  type="text"
                                  className="from-input date-picker-input-to"
                                  value={moment(
                                    selectedFromDates[0].endDate
                                  ).format("MMM D - YYYY")}
                                  onChange={handleDateChangeFromInpEnd}
                                  style={{
                                    borderColor: secondInputBorderColor,
                                  }}
                                />
                              </div>
                            </div>
                            <div className="setInfo">
                              <Row>
                                <Col span={20}>
                                  <span
                                    style={{ position: "relative", top: "3px" }}
                                  >
                                    <img src={info} alt="info"></img>
                                  </span>
                                  <span style={{ fontSize: "14px" }}>
                                    {" "}
                                    We will select the same number of days,
                                    you've selected above.
                                  </span>
                                </Col>
                              </Row>
                            </div>
                          </>
                        )}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          paddingBottom: "10%",
                          position: "absolute",
                          top: "84%",
                          marginTop: "0%",
                        }}
                      >
                        <Button
                          type="default"
                          className="apply-button"
                          onClick={handleOk}
                        >
                          Apply
                        </Button>

                        <span className="cancel-text" onClick={handleCancel}>
                          Cancel
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Modal>
              <div>
                <TitleComponent />
              </div>
              <br />
              <br />

              <div className="SChart">
                <div className="SC_CS_Chart">
                  <div className="NewDesignLeftPanel">
                    <Row>
                      <Col
                        style={{
                          marginTop: "1%",
                          padding: "0% 0.3% 0% 0.3%",
                          width: "8%",
                        }}
                      >
                        <div className="setupNewDesign">
                          <p>Hello1</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello2</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello3</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello4</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello5</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello6</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello7</p>
                        </div>

                        <div className="setupNewDesign">
                          <p>Hello8</p>
                        </div>
                      </Col>
                    </Row>
                  </div>

                  <Row style={{ marginTop: "-12%" }}>
                    <Col span={14} className="CS_SuperChart_Tabs">
                      <Tabs
                        style={{ transform: "translate(0px, 12px)" }}
                        defaultActiveKey={tabsArraySC[0]?.label}
                        items={superChartItems}
                        onChange={(e: any) => changeProductType(e)}
                      />
                    </Col>
                  </Row>

                  {!compareChart && !candleChart ? (
                    <LineChart
                      setProductType={setProductType}
                      superChartGraphType={superChartGraphType}
                      setSuperChartGraphType={setSuperChartGraphType}
                    />
                  ) : compareChart ? (
                    <CompareChart
                      startDateRange={startDateRange}
                      setStartDateRange={setStartDateRange}
                      setLastDateRange={setLastDateRange}
                      lastDateRange={lastDateRange}
                    />
                  ) : (
                    <CandleStick
                      intravals={intravals}
                      setIntravals={setIntravals}
                      activeRange={activeRange}
                      setActiveRange={setActiveRange}
                      modaldata={productType}
                      // product: "646ef042b2610ea0b07f3379",
                      productdata={testTypeData}
                      locationdata={locationData}
                    />
                  )}

                  <div className="SC_Toolbar">
                    <Row>
                      <Col span={24} className="parentContainerSC">
                        <div className="leftContainer">
                          {/* <div span={1} className="CS_Tabs_time"></div> */}
                          <div className="CS_Tabs_time">
                            <div className="timeRangeButtons">
                              <span
                                className={`timeRangeButton ${
                                  activeRange === "1D" ? "active" : ""
                                }`}
                                onClick={() => handleTimeRangeClick("1D")}
                              >
                                1D
                              </span>
                              <span
                                className={`timeRangeButton ${
                                  activeRange === "1W" ? "active" : ""
                                }`}
                                onClick={() => handleTimeRangeClick("1W")}
                              >
                                1W
                              </span>
                              <span
                                className={`timeRangeButton ${
                                  activeRange === "1M" ? "active" : ""
                                }`}
                                onClick={() => handleTimeRangeClick("1M")}
                              >
                                1M
                              </span>
                              {/* <span
                                className={`timeRangeButton ${
                                  activeRange === "3M" ? "active" : ""
                                }`}
                                onClick={() => handleTimeRangeClick("3M")}
                              >
                                3M
                              </span> */}
                              <span
                                className={`timeRangeButton ${
                                  activeRange === "1Y" ? "active" : ""
                                }`}
                                onClick={() => handleTimeRangeClick("1Y")}
                              >
                                1Y
                              </span>
                            </div>
                          </div>
                          {/* <div className="CS_Tabs_time_date"> */}
                          <div
                            className={`CS_Tabs_time_date ${
                              makeDateCompareDisabled == "yes"
                                ? "dateCompareDivDisabled"
                                : ""
                            }`}
                          >
                            <div
                              className={`time-range-container-Manual ${
                                dateRange === "Date" ? "active" : ""
                              }`}
                            >
                              {dateRange == "" ? (
                                <>
                                  <img
                                    src={blackCalendar}
                                    alt="list"
                                    style={{
                                      width: "24px",
                                      height: "23px",
                                      marginTop: "-2px",
                                    }}
                                  />
                                  <span onClick={showCalendar} style={{}}>
                                    {" "}
                                    Date Range{" "}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <img
                                    src={blackCalendar}
                                    alt="list"
                                    style={{
                                      width: "24px",
                                      height: "23px",
                                      marginTop: "-2px",
                                    }}
                                  />
                                  <span onClick={showCalendar} style={{}}>
                                    {" "}
                                    {/* Date Range: Active */}
                                    <span style={{ color: "black" }}>
                                      Date Range:
                                    </span>
                                    <span style={{ color: "00570E" }}></span>{" "}
                                    Active
                                  </span>
                                  <span>
                                    <img
                                      src={
                                        dateRange === "Date" ? closeIcon : ""
                                      }
                                      alt=""
                                      className={`${
                                        dateRange === "Date"
                                          ? "activeDateRange"
                                          : "nonActiveDateRange"
                                      }`}
                                      onClick={() => clearDateRange()}
                                      style={{ width: "45px", height: "25px" }}
                                    ></img>
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="CS_Interval">
                            {/* <SCIntervalDropdown onClickIntervalControl={onClickIntervalControl} /> */}
                            <Popover
                              placement="top"
                              trigger="click"
                              onOpenChange={handleOpenChange}
                              visible={openPopover}
                              title={
                                <SCIntervalItem
                                  toolData={intervalData}
                                  onIntervalSelect={handleIntervalSelect}
                                />
                              }
                            >
                              <div className="tools-icon">
                                <img
                                  src={
                                    intravals !== ""
                                      ? interval_expand
                                      : interval
                                  }
                                  alt="list"
                                  style={{
                                    width: "27px",
                                    height: "27px",
                                    marginRight: "10px",
                                  }}
                                />
                                <div
                                  className={
                                    intravals !== ""
                                      ? "selectActive"
                                      : "in-active"
                                  }
                                >
                                  Interval: {intravals}
                                </div>
                                {intravals !== "" ? (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                  >
                                    <path
                                      d="M6 15L12 9L18 15"
                                      stroke="#00570E"
                                      stroke-width="1.9"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                ) : (
                                  <img src={selectDown} alt="down" />
                                )}
                              </div>
                            </Popover>
                          </div>
                          {/* <div span={1} className="CS_Tabs_time"></div> */}
                        </div>

                        <div className="rightContainer">
                          <div className="CS_Feedback_risk ">
                            <div className="feedbackDisabled">
                              <img
                                src={riskDistribution}
                                alt="risk"
                                style={{ marginBottom: "-5px" }}
                              />
                              &nbsp;
                              <span>Risk Distribution</span>
                            </div>
                          </div>
                          <div className="CS_Feedback_compare ">
                            <div className="compareDisabled">
                              <img
                                src={compareModel}
                                alt="compare"
                                style={{ marginBottom: "-5px" }}
                              />
                              &nbsp;
                              <span>Compare Models</span>
                            </div>
                          </div>
                          {/* <div className="CS_Feedback_axis"> */}
                          <div
                            className={`CS_Feedback_axis ${
                              makeAxisDisabled == "yes" ? "axisDivDisabled" : ""
                            }`}
                          >
                            <div
                              className={`highlightAxisControl ${
                                axisControlFlag === "MakeActive" ? "active" : ""
                              }`}
                            >
                              <AxisControl
                                activeRange={activeRange}
                                setActiveRange={setActiveRange}
                                catchAxisRange={catchAxisRange}
                                axisControlFlag={axisControlFlag}
                                setCatchAxisRange={setCatchAxisRange}
                                setAxisControlFlag={setAxisControlFlag}
                                setMakeDateCompareDisabled={
                                  setMakeDateCompareDisabled
                                }
                              />
                              {axisControlFlag == "MakeActive" ? (
                                <span style={{ color: "#00570E" }}>
                                  : Active
                                </span>
                              ) : (
                                ""
                              )}
                              <img
                                src={
                                  axisControlFlag === "MakeActive"
                                    ? closeIcon
                                    : ""
                                }
                                alt=""
                                className={`${
                                  axisControlFlag === "MakeActive"
                                    ? "activeAxis"
                                    : "nonActiveAxis"
                                }`}
                                onClick={() => clearActiveClass()}
                                style={{ width: "45px", height: "25px" }}
                              ></img>
                            </div>
                          </div>
                          <div className="CS_Feedback_tools">
                            <div>
                              <SCToolsDropdown
                                superChartGraphType={superChartGraphType}
                                setSuperChartGraphType={setSuperChartGraphType}
                              />
                            </div>
                          </div>
                          <div className="CS_view_super_chart">
                            <div>
                              {" "}
                              <ExportChartPdf
                                initialFromDate={initialFromDate}
                                initialToDate={initialToDate}
                                onClickExportPdf={onClickExportPdf}
                              />
                            </div>
                          </div>
                          {/* <div className="CS_Tabs_time"></div> */}
                        </div>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </div>
            {/* Main Div Ends Here */}
          </CompareChartContext.Provider>
        </ToolsContext.Provider>
      </ChartContext.Provider>
    </>
  );
};

export default SuperChart;
