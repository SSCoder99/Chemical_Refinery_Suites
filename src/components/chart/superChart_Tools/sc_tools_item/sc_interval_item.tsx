/* eslint-disable @typescript-eslint/no-unused-vars */
import "./sc_tools_item.scss";
import info from "./../../../../assets/images/info.svg";
import { Switch } from "antd";
import moment from "moment";

import React, { useEffect, useState } from "react";

const SCIntervalItem = (props: any) => {
  // console.log(props.toolData);
  const setInterval = (index: string) => {
    // console.log("api call", index);
    props.onIntervalSelect(index);
  };
  return (
    <>
      {" "}
      <ul className="tools-list-interval">
        {" "}
        {props.toolData.map((item: any) => {
          return (
            <li key={item.name + item.id}>
              {" "}
              <input
                type="radio"
                id="html"
                name="fav_language"
                disabled={item.disabled}
                value={item.value}
                onClick={() => setInterval(item.value)}
              />{" "}
              <span style={{ marginLeft: "10px", fontWeight: "600" }}>
                {item.name}
              </span>{" "}
            </li>
          );
        })}{" "}
      </ul>{" "}
    </>
  );
};

export default SCIntervalItem;
