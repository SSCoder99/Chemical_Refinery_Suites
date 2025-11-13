/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
// chart.render();

import "./dashboard.scss";
import React, { Component, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import sayhello from "../../assets/images/sayhello.svg";
import ToolsDropdown from "../../components/chart/tools_dropdown/tools_dropdown";
import AreaChart from "../../components/chart/area_chart/area_chart";
import ProgressBar from "../../components/chart/progress_bar/progress_bar";
import sensorImpactJson from "./../../assets/json/sensorImpact.json";
import axios from "axios";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useNavigate } from "react-router-dom";
import requestFeedback from "../../assets/images/requestSpeaker.svg";
import clock from "../../assets/images/clock.svg";
import { RightOutlined } from "@ant-design/icons";
import { Tabs, Select, Col, Row, Button, Popover } from "antd";
import type { TabsProps } from "antd";
import {
  getLocationData,
  getTestTypeData,
  getTabsData,
  getChartData,
  getSensorImpactData,
} from "../../redux/dashboard_slice";
import DownArrow from "../../assets/images/down-arrow.svg";
import moment from "moment";
import { locationArray } from "../../components/chart/interface";
import { DashboardContext } from "../../contexts/DashboardContext";
import WavesTitle from "../../components/waves-title/waves-title";
import Chemi from "../../components/chemi";
import PortalShapes from "../../components/chemi/PortalShapes";
import TimeIntervalOptionsDropdown from "../../components/chart/area_chart/time_interval_options";
import HeatMap from "../../components/chart/heat_map/heat_map";
// import SampleChart from "../../components/chart/sample_chart/sample_chart";

// Location array & Test Type Array will come from Backend :::
const timeOption = [
  {
    value: "1D",
    label: "1 Day",
  },
  {
    value: "1W",
    label: "1 Week",
  },
  {
    value: "1M",
    label: "1 Month",
  },
];

const timeIntervalOptions = [
  {
    name: "1 Day",
    id: "1D",
    isActive: false,
  },
  {
    name: "1 Week",
    id: "1W",
    isActive: false,
  },
  {
    name: "1 Month",
    id: "1M",
    isActive: false,
  },
];

const DashBoard = (props: any) => {
  const [changeThreshold, setChangeThreshold] = useState("");
  const [aboveKey, setAboveKey] = useState(false);
  const [belowKey, setBelowKey] = useState(false);

  const [openPopover, setOpenPopover] = useState(false);
  const [timeSeries, setTimeSeries] = useState<any>(timeIntervalOptions);
  const [timeSeriesRange, setTimeSeriesRange] = useState("1 Day");

  const [dashboardGraphType, setDashboardGraphType] = useState("line");
  const [rangeValue, setRangeValue] = useState("1D");
  const [isLoading, setIsLoading] = useState(true);
  var [locationType, setLocationType] = useState<any>(""); // Initial Value of Location Dropdown
  var [testType, setTestType] = useState<any>(""); // Initial Value of Test Type Dropdown
  var [productType, setProductType] = useState<any>(""); // Initial Tabs Selected for Chart
  var [sensorType, setSensorType] = useState<any>(""); // Initial Tabs Selected for Sensor Impact
  var [locationArray, setLocationArray] = useState<any>([] || null); // Location Array Dropdown Values
  var [testTypeArray, setTestTypeArray] = useState<any>([] || null); // Test Type ArrayDropdown Values
  var [tabsArray, setTabsArray] = useState<any>([] || null); // Tabs Options of Dashboard Chart
  const [resetThreshold, setResetThreshold] = useState(false);
  var [dashboardFromDate, setDashboardFromDate] = useState<any>(
    moment()
      .subtract(1, "day")
      .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
      .toLocaleString()
  );
  var [dashboardToDate, setDashboardToDate] = useState<any>(
    moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]").toLocaleString()
  );

  // var [dashboardFromDate, setDashboardFromDate] = useState<any>("2023-05-19T13:34:11.300Z");
  // var [dashboardToDate, setDashboardToDate] = useState<any>("2023-05-29T13:34:11.300Z");

  const dispatch = useAppDispatch(); // For Passing the Response to Other Components to Use that Response
  const navigate = useNavigate(); // To Navigate from One Component to Other Component

  // Getting the Response Data from Redux Slice
  const { locationData, testTypeData, chartsData, sensorImpactData } =
    useAppSelector((state) => state?.dashboardResponse);

  // OnChange Functions :::
  const onChangeLocation = (location: any) => {
    // console.log("Location Type Selected --> ", location);
    setLocationType(location);
    locationType = location;
  };
  const onChangeTestType = (type: any) => {
    // console.log("Test Type Selected --> ", type);
    setTestType(type);
    testType = type;
    setSelectedTestType(type);
    // getTestTypes(locationType);
    const tabsObj = {
      location: locationType,
      testType: testType,
      // location: "64608c404f52c1ecc24ae53c",
      // testType: "6486abf316aeb03eb187837e",
    };
    dispatch(getTestTypeData(testType));

    // console.log("Tabs Obj ::: ", tabsObj);
    getAllTabs(tabsObj);
  };
  const onTabChange = (productName: any) => {
    // console.log("Tabs Selected --> " + productName);
    setProductType(productName);
    productType = productName;
  };
  const onChangeTimeOption = (timeId: any) => {
    // console.log("Time Selected --> " + timeId);
    setRangeValue(timeId);
    if (timeId === "1D") {
      setDashboardFromDate(
        moment()
          .subtract(1, "day")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString()
      );
      setDashboardToDate(
        moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]").toLocaleString()
      );
    }
    if (timeId === "1W") {
      setDashboardFromDate(
        moment()
          .subtract(1, "week")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString()
      );
      setDashboardToDate(
        moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]").toLocaleString()
      );
    }
    if (timeId === "1M") {
      setDashboardFromDate(
        moment()
          .subtract(1, "month")
          .format("YYYY-MM-DDTHH:mm:ss.SSS[Z]")
          .toLocaleString()
      );
      setDashboardToDate(
        moment().format("YYYY-MM-DDTHH:mm:ss.SSS[Z]").toLocaleString()
      );
    }
  };

  // All Get API Calls :::
  useEffect(() => {
    getLocations();
  }, []);

  const getLocations = () => {
    axios
      .get("http://localhost:8001/api/powerchart/getAllLocations")
      .then(({ data }) => {
        dispatch(getLocationData(data.location[0].value));
        setLocationArray(data.location);
        locationArray = data.location;
        // console.log("Location Array >>>>", locationArray);

        let initialLocation = locationArray[0].value;
        // console.log(initialLocation);
        setLocationType(initialLocation);
        locationType = initialLocation;

        getTestTypes(initialLocation);
      });
  };
  const getTestTypes = (locationId: any) => {
    axios
      .get("http://localhost:8001/api/powerchart/getAllProducts", {
        params: { locationId }, // Pass the locationId as a query parameter
      })

      .then(({ data }) => {
        dispatch(getTestTypeData(data.testType[0]?.value));
        setTestTypeArray(data.testType);
        testTypeArray = data.testType;
        // console.log("Type Array >>>>", testTypeArray);

        let initialTestType = testTypeArray[0]?.value;
        setTestType(initialTestType);
        testType = initialTestType;

        const tabsObj = {
          location: locationType,
          testType: testType,
          // location: "64608c404f52c1ecc24ae53c",
          // testType: "6486abf316aeb03eb187837e",
        };

        // console.log("Tabs Obj ::: ", tabsObj);
        getAllTabs(tabsObj);
      });
  };
  const getAllTabs = (tabsObj: any) => {
    axios
      .post("http://localhost:8001/api/powerchart/getAllModels/", tabsObj)
      .then((response) => {
        dispatch(getTabsData(response?.data));
        setTabsArray(response?.data?.product);
        tabsArray = response?.data?.product;
        // console.log("Tabs Options Array >>> ", response?.data?.product);

        let initialProductType = tabsArray[0].key;
        // console.log("Initial Product Type >>> ", initialProductType);
        setProductType(initialProductType);
        productType = initialProductType;

        getSensorImpactDetails(productType);
      });
  };

  // Sensor Impact API Call :::
  const callSensorFn = (event: any) => {
    // console.log("Sensor Function is Called on Progress Change::: ");
    getSensorImpactDetails(event);
  };
  const getSensorImpactDetails = (sensorType: any) => {
    axios
      .get("http://localhost:8001/api/powerchart/getAllSensorImpact", {
        params: { locationType, testType, productType },
      })
      .then((response) => dispatch(getSensorImpactData(response?.data)));
  };

  // Request Parameters for Post Request :::
  const requestObj = {
    modal: productType,
    // product: "646ef042b2610ea0b07f3379",
    product: testType,
    location: locationType,
    fromDate: dashboardFromDate,
    toDate: dashboardToDate,
    linearPrediction: true,
    predictionAvg: true,
  };
  useEffect(() => {
    if (productType) {
      setIsLoading(true);
      getDashboardData();
    }
  }, [productType, dashboardFromDate, dashboardToDate]);
  const getDashboardData = () => {
    setResetThreshold(false);
    axios
      .post("http://localhost:8001/api/powerchart/getData", requestObj)
      .then((response) => {
        setResetThreshold(true);
        dispatch(getChartData(response?.data));
        setIsLoading(false);
      });
  };

  // const goToSuperChart = (rangeValue: any) => {
  //   // navigate("/superchart");
  //   navigate("/superchart", {
  //     state: {
  //       defaultValue: rangeValue,
  //     },
  //   });
  // };

  const goToSuperChart = (rangeValue: any) => {
    // navigate("/superchart");
    navigate("/superchart", {
      state: {
        selectedRange: rangeValue,
      },
    });
  };
  const [selectedTestType, setSelectedTestType] = useState("Phosphate"); // Set the initial selected testType

  // Assuming you are using antd's Select component, use Option for rendering the options
  const testTypeOptions = testTypeArray.map((testType: any) => (
    <Select.Option key={testType.productName} value={testType.value}>
      {testType.productName}
    </Select.Option>
  ));
  // Chart Navigation Tab Options :::
  const dashboardItems: TabsProps["items"] = tabsArray;
  const [chartState, setChartState] = useState({
    series: [],
    options: {
      xaxis: {
        type: "datetime",
        categories:
          chartsData?.dashboard?.airesults.map((i: any) => i.timeStamp) || [],
      },
    },
  });

  // #region handleKeyDown
  const [showWavesElement, setWavesShowElement] = useState(false);
  const [showAIElement, setAIShowElement] = useState(false);
  const [AIElementFadeOut, setAIElementFadeOut] = useState(false);
  const [showChemiElement, setChemiShowElement] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: any) => {
      if (event.ctrlKey && event.key === "1") {
        setWavesShowElement((prevState) => !prevState);
      }
      if (event.ctrlKey && event.key === "2") {
        setChemiShowElement((prevState) => !prevState);
        setAIShowElement(showAIElement);
        setTimeout(() => {
          window.scrollTo({
            top: document.body.scrollHeight - 1250,
            behavior: "smooth",
          });
        }, 500);
      }
      if (event.ctrlKey && event.key === "3") {
        setAIShowElement((prevState) => !prevState);
        // setTimeout(() => {
        //   setAIShowElement((prevState) => !prevState);
        // }, 2000);
      }
    };

    // Add event listener
    window.addEventListener("keydown", handleKeyDown);

    // Clean up: remove event listener when the component is unmounted
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); // Empty dependency array means this effect runs once on mount and clean up on unmount
  // #endregion handleKeyDown
  const onBubbleChange = (bubbleIndex: any) => {
    if (bubbleIndex == 1) {
      setTimeout(() => {
        setAIShowElement(bubbleIndex);
      }, 2750);
    } else {
      if (showAIElement) {
        setTimeout(() => {
          setAIElementFadeOut(true);
          setTimeout(() => {
            setAIShowElement(false);
            setAIElementFadeOut(false);
          }, 1250);
        }, 0);
      }
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    console.log("popover status --- ", newOpen);
    setOpenPopover(newOpen);
  };

  // JSX Starts Here :::
  return (
    <>
      <DashboardContext.Provider value={{ chartState, setChartState }}>
        <div className="dashboard-main">
          {showWavesElement && <WavesTitle />}
          <div className="leftDiv">
            <p className="dashboard-welcome"> Welcome </p>

            <span style={{ display: "flex" }}>
              <p className="dashboard-to"> to your dashboard, </p>
              <p className="loggedin-name">
                {" "}
                Fawaz Alhajeri <img src={sayhello} alt="hello" />{" "}
              </p>
            </span>

            <p className="dropdownText">
              Please select your dashboard's gas plant, chemical and time frame.
            </p>

            <div className="location-dec">
              <div className="parent-dropdown">
                <Select
                  popupClassName="location-dropdown"
                  options={locationArray}
                  onChange={(e: any) => onChangeLocation(e)}
                  defaultValue="Khursaniya Gas Plant"
                  dropdownStyle={{ marginTop: "-20px" }}
                  style={{ width: 220 }}
                />
                <span className="boldArrow">
                  <img src={DownArrow} alt="down-arrow"></img>
                </span>
              </div>
              <div className="parent-dropdown">
                <Select
                  popupClassName="location-dropdown"
                  onChange={(e: any) => onChangeTestType(e)}
                  style={{ width: 140 }}
                  value={selectedTestType}
                >
                  {testTypeOptions}
                </Select>
                <span className="boldArrow">
                  <img src={DownArrow} alt="down-arrow"></img>
                </span>
              </div>
              {/* <div className="parent-dropdown">
                <Select
                  popupClassName="location-dropdown"
                  options={timeOption}
                  onChange={(e: any) => onChangeTimeOption(e)}
                  defaultValue="1 Day"
                  style={{ width: 130 }}
                />
                <span className="boldArrow">
                  <img src={DownArrow} alt="down-arrow"></img>
                </span>
              </div> */}
            </div>
          </div>
          {/* Left Div Ends Here */}

          <div className="dashboardChart">
            <div className="main_CS_Chart" style={{ overflow: "hidden" }}>
              <Row>
                <Col span={15} className="CS_Area_Tabs">
                  <Tabs
                    style={{ transform: "translateY(0px, -32px)" }}
                    defaultActiveKey={tabsArray[0]?.label}
                    items={dashboardItems}
                    onChange={(e: any) => onTabChange(e)}
                  />
                </Col>

                <Col span={2} className="CS_time_interval">
                  <div>
                    <span>
                      <img
                        src={clock}
                        alt="clock"
                        style={{
                          marginBottom: "-5px",
                          position: "relative",
                          left: "-10%",
                        }}
                      />
                    </span>
                    <Popover
                      placement="bottom"
                      trigger="hover"
                      onOpenChange={handleOpenChange}
                      title={
                        <TimeIntervalOptionsDropdown
                          onChangeTimeOption={onChangeTimeOption}
                          handleOpenChange={handleOpenChange}
                          timeSeries={timeSeries}
                          timeSeriesRange={timeSeriesRange}
                          setTimeSeriesRange={setTimeSeriesRange}
                          openPopover={openPopover}
                          setOpenPopover={setOpenPopover}
                        />
                      }
                    >
                      {timeSeriesRange}
                    </Popover>
                    <span className="newBoldArrow">
                      <img src={DownArrow} alt="down-arrow"></img>
                    </span>
                  </div>
                </Col>

                <Col span={3} className="CS_tools">
                  <div>
                    <ToolsDropdown
                      dashboardGraphType={dashboardGraphType}
                      setDashboardGraphType={setDashboardGraphType}
                      changeThreshold={changeThreshold}
                      setChangeThreshold={setChangeThreshold}
                      aboveKey={aboveKey}
                      setAboveKey={setAboveKey}
                      belowKey={belowKey}
                      setBelowKey={setBelowKey}
                    />
                  </div>
                </Col>

                <Col span={3} className="CS_view_dash_chart">
                  <span
                    onClick={() => goToSuperChart(rangeValue)}
                    style={{ display: "flex", whiteSpace: "nowrap" }}
                  >
                    View in Super Chart&nbsp;
                    <RightOutlined />
                  </span>
                </Col>
                <Col span={1}></Col>
              </Row>

              <AreaChart
                resetThreshold={resetThreshold}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                dashboardGraphType={dashboardGraphType}
                setDashboardGraphType={setDashboardGraphType}
                changeThreshold={changeThreshold}
                setChangeThreshold={setChangeThreshold}
                aboveKey={aboveKey}
                setAboveKey={setAboveKey}
                belowKey={belowKey}
                setBelowKey={setBelowKey}
              />
            </div>
            <br />
            <br />
          </div>
          {/* Area Chart Ends Here */}

          {/* <div>
            <SampleChart />
          </div> */}

          <div className="ProgressBar">
            <ProgressBar
              setSensorType={setSensorType}
              sensorType={sensorType}
              callSensorFn={callSensorFn}
            />
          </div>
          {/* Progress Bar Ends Here */}
          <br />
          <br />

          <div className="heatmapMain">
            <HeatMap />
          </div>
          {/* HeatMap Ends Here */}
          <br />
          <br />
        </div>
      </DashboardContext.Provider>
      {showChemiElement && (
        <div id="chemi-and-other-container">
          {showChemiElement && <Chemi onBubbleChange={onBubbleChange} />}
          {showAIElement && (
            <PortalShapes
              className={AIElementFadeOut ? "ai-element-fade-out" : ""}
            />
          )}
        </div>
      )}
    </>
  );
};

export default DashBoard;
