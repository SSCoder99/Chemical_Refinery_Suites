/* eslint-disable eqeqeq */
/* eslint-disable @typescript-eslint/no-unused-vars */

import "./tools_item.scss";
import info from "./../../../../assets/images/info.svg";
import { Switch, Col, Row } from "antd";
import disableSwitch from "../../../../assets/images/switch_disabled.svg";
import enableSwitch from "../../../../assets/images/switch_enabled.svg";
import React, { useEffect, useState } from "react";

const ToolsItem = (props: any) => {
  return (
    <>
      <ul className="tools-list">
        {props.toolData.map((item: any) => {
          return (
            <li key={item.name + item.id}>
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

              <Switch
                // checkedChildren="ON"
                // unCheckedChildren="OFF"
                style={{ float: "right", marginTop: "3%" }}
                onChange={(e) => {
                  props.changeItem(e, item.id);
                }}
              />

              <Row>
                <Col span={21}>
                  <p
                    style={{
                      color: "#575757",
                      fontSize: "16px",
                      fontWeight: 400,
                      lineHeight: "16.94px",
                      paddingTop: "4%",
                    }}
                  >
                    {item.description}
                  </p>
                </Col>
              </Row>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default ToolsItem;
