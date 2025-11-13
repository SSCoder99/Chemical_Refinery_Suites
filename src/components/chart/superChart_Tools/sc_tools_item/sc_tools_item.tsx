/* eslint-disable @typescript-eslint/no-unused-vars */
import "./sc_tools_item.scss";
import info from "./../../../../assets/images/info.svg";
import { Switch, Row, Col } from "antd";

const SCToolsItem = (props: any) => {
  return (
    <>
      <ul className="tools-list">
        {props.toolData.map((item: any) => {
          return (
            <li key={item.name + item.id}>
              <span style={{ fontWeight: "500", fontSize: "17px" }}>
                {item.name}
                {/* <sup>
                  <img
                    style={{ marginLeft: "10px", marginBottom: "-8px" }}
                    src={info}
                    alt="info"
                  />
                </sup> */}
              </span>
              <Switch
                checked={item.isActive}
                style={{ float: "right" }}
                onChange={(e) => {
                  props.changeItem(e, item.id);
                }}
              />
              <Row>
                <Col span={20} style={{ fontSize: "16px", fontWeight: "400" }}>
                  <p>{item.description}</p>
                </Col>
              </Row>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default SCToolsItem;
