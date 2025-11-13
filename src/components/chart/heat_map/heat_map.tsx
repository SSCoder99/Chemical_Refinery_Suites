/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import "./heat_map.scss";
import type { TabsProps } from "antd";
import { Col, Row, Tabs, Progress, Card } from "antd";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import ReactApexChart from "react-apexcharts";

const HeatMap = ({ sensorType, setSensorType, sensorImpactJson }: any) => {
  const dispatch = useAppDispatch();

  const { tabsData, sensorImpactData } = useAppSelector(
    (state: any) => state.dashboardResponse
  );
  const { locationData, testTypeData } = useAppSelector(
    (state: any) => state?.dashboardResponse
  );

  const sensorItems: TabsProps["items"] = [tabsData.product][0];

  // Tabs of Heat Map Card :::
  const changeSensorItems = (event: any) => {
    setSensorType(event);
    // getHeatMapDetails(locationData, testTypeData, event);
  };

  const generateData = (count: any, yrange: any) => {
    var i = 0;
    var series = [];
    while (i < count) {
      var x = (i + 1).toString();
      var y =
        Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      series.push({
        x: x,
        y: y,
      });
      i++;
    }
    return series;
  };

  const heatMapState: any = {
    series: [
      {
        name: "Jan",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Feb",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Mar",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Apr",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "May",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Jun",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Jul",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      {
        name: "Aug",
        data: generateData(10, {
          min: -30,
          max: 55,
        }),
      },
      //   {
      //     name: "Sept",
      //     data: generateData(10, {
      //       min: -30,
      //       max: 55,
      //     }),
      //   },
      //   {
      //     name: "Oct",
      //     data: generateData(10, {
      //       min: -30,
      //       max: 55,
      //     }),
      //   },
      //   {
      //     name: "Nov",
      //     data: generateData(10, {
      //       min: -30,
      //       max: 55,
      //     }),
      //   },
      //   {
      //     name: "Dec",
      //     data: generateData(10, {
      //       min: -30,
      //       max: 55,
      //     }),
      //   },
    ],
    options: {
      chart: {
        type: "heatmap",
        toolbar: {
          show: true,
          tools: {
            zoom: false,
            selection: false,
            pan: false,
            reset: false,
            zoomin: false,
            zoomout: false,
            download: false,
          },
        },
      },
      plotOptions: {
        heatmap: {
          distributed: true,
          reverseNegativeShade: true,
          enableShades: false,
          //   shadeIntensity: 0.9,
          radius: 0,
          colorScale: {
            ranges: [
              {
                from: -30,
                to: 5,
                name: "low",
                color: "#CEDED1",
              },
              {
                from: 6,
                to: 20,
                name: "medium",
                color: "#6C997A",
              },
              {
                from: 21,
                to: 45,
                name: "high",
                color: "#4D835F",
              },
            ],
          },
        },
      },
      grid: {
        padding: {
          right: 20,
        },
      },
      dataLabels: {
        enabled: true,
        style: {
          fontSize: "1.2em",
          fontFamily: "Montserrat, Arial, sans-serif",
          fontWeight: "700",
          colors: ["#FFFFFF"],
        },
      },
      tooltip: {
        custom: function ({ series, seriesIndex, dataPointIndex, w }: any) {
          if (w.globals.seriesNames[seriesIndex] !== "") {
            return series[seriesIndex][dataPointIndex];
          } else {
            return "";
          }
        },
      },
      legend: {
        position: "bottom",
        horizontalAlign: "center",
        offsetX: 0,
        offsetY: 15,
        height: 40,
      },
      yaxis: {
        opposite: true,
        tickAmount: 8,
      },
    },
  };

  return (
    <>
      <div className="heatmap_info">
        <p className="heatmap_welcome">Get a bird's eye view</p>
        <p className="heatmap_graph">with our 8-hour shift heatmap</p>
      </div>
      <div className="heatmapCard">
        <Card
          title="HeatMap"
          bordered={true}
          style={{
            width: 800,
            height: 800,
            borderRadius: "50px",
            boxShadow:
              "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
          }}
        >
          <p className="heatmap_heading">
            Each cell represents the average of predictions made every 8 hours,
            which is the average of 48 predictions
          </p>

          <div className="heatmap_tabCard">
            <div>
              <Row>
                <Col span={24} className="heatmap_tabCols">
                  <Tabs
                    defaultActiveKey={sensorType}
                    items={sensorItems}
                    onChange={(event: any) => changeSensorItems(event)}
                  />
                </Col>
              </Row>
            </div>

            <div>
              <ReactApexChart
                type="heatmap"
                series={heatMapState.series}
                options={heatMapState.options}
                width={"100%"}
                height={500}
              />
            </div>
          </div>
        </Card>{" "}
        {/*Card Modal Ends Here ::: */}
      </div>{" "}
      {/* Main Div Ends Here ::: */}
    </>
  );
};

export default HeatMap;
