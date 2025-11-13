/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Tabs, Progress, Card } from "antd";
import type { TabsProps } from "antd";
import { Col, Row } from "antd";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import "./progress_bar.scss";
import ThreeDProgressBar from "./ThreeDProgressBar";
import axios from "axios";
import { getSensorImpactData } from "../../../redux/dashboard_slice";

// Fetching the Value of Sensor Type from Index.tsx to Progress Component :::
const ProgressBar = ({ sensorType, setSensorType, sensorImpactJson }: any) => {
  const dispatch = useAppDispatch(); // For Passing the Response to Other Components to Use that Response

  const { tabsData, sensorImpactData } = useAppSelector(
    (state: any) => state.dashboardResponse
  );
  const { locationData, testTypeData } = useAppSelector(
    (state: any) => state?.dashboardResponse
  );

  // console.log("Tabs Data ---", tabsData.product);
  // console.log("Sensor Impact Data ---", sensorImpactData);

  // Options of Sensor Impact Tabs :::
  const sensorItems: TabsProps["items"] = [tabsData.product][0];
  //  console.log("Tabs Data ---", sensorItems);
  //  console.log("Tabs Length ---", sensorItems?.length);

  // Tabs of Sensor Impact Card :::
  const changeSensorItems = (event: any) => {
    // console.log("Sensor Impact Type ---> " + event);
    setSensorType(event);
    getSensorImpactDetails(locationData, testTypeData, event);
  };

  const getSensorImpactDetails = (
    locationType: any,
    testType: any,
    productType: any
  ) => {
    axios
      .get("http://localhost:8001/api/powerchart/getAllSensorImpact", {
        params: { locationType, testType, productType },
      })
      .then((response) => {
        console.log(response?.data);
        dispatch(getSensorImpactData(response?.data));
      });
  };

  return (
    <>
      <div className="info">
        <p className="progress_welcome">Stay up to date</p>
        <p className="progress_sensor">with our AI sensors</p>
      </div>
      <div className="progressCard">
        <Card
          title="Top Contribution Percentage of Sensors"
          bordered={true}
          style={{
            width: 800,
            height: 820,
            borderRadius: "50px",
            boxShadow:
              "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
          }}
        >
          <p className="progress_heading">
            Sensor Impact is the percentage contribution of the top 6 sensorsout
            of 50 impacting the prediction
          </p>

          <div className="tabCard">
            <Row>
              <Col span={24} className="tabCols">
                <Tabs
                  defaultActiveKey={sensorType}
                  items={sensorItems}
                  onChange={(event: any) => changeSensorItems(event)}
                />
              </Col>
            </Row>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#2B2B2B",
                fontSize: "18px",
                padding: "0 8px",
                marginBottom: "24px",
              }}
            >
              <span className="leftAlign">Sensor Name</span>
              <span className="rightAlign">Sensor Impact</span>
            </div>

            <div className="sensorImpactData">
              {/* API JSON */}
              {sensorImpactData?.sensor?.map((val: any, index: any) => {
                return (
                  <>
                    {/* <span className="leftAlignValues">{val.name}</span>
                    <span className="rightAlignValues">% {val.percentage}</span> */}
                    {/* <Progress
                      style={{ paddingBottom: "2%" }}
                      percent={val.percentage}
                      strokeColor={index % 2 === 0 ? "#008947" : "#3654F0"}
                      showInfo={false}
                    /> */}
                    <ThreeDProgressBar
                      title={val.name}
                      percentage={val.percentage}
                      colors={
                        index % 2 === 0
                          ? ["#2c9d66", "#59b388", "#008947"]
                          : ["#5871F3", "#7C91F5", "#3754F0"]
                      }
                    />
                  </>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

export default ProgressBar;
