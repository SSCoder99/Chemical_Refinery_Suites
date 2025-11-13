/* eslint-disable @typescript-eslint/no-redeclare */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Switch, Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import "./time_interval_options.scss";

const TimeIntervalOptionsDropdown = (props: any) => {
  console.log("Props --- ", props);

  const clickHandler = (evt: any, evt2: any) => {
    // console.log(evt);
    props.setTimeSeriesRange(evt2);
    props.onChangeTimeOption(evt);
    props.handleOpenChange(false);
  };

  return (
    <>
      <ul className="time-series-list">
        {props.timeSeries.map((item: any) => {
          return (
            <li
              onClick={() => clickHandler(item.id, item.name)}
              key={item.name + item.id}
            >
              <span
                style={{
                  color: "#1A1A1A",
                  fontSize: "17px",
                  fontWeight: 500,
                  lineHeight: "19.36px",
                }}
              >
                {item.name}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default TimeIntervalOptionsDropdown;
