/* eslint-disable jsx-a11y/alt-text */
import React from "react";
import { Typography, Row, Col } from "antd";
import "./TitleComponent.scss";
import electric from "./electric.png";
import metalAtom from "./metal-atom-1.png";
import haloBackground from './halo-gradient.png';

const { Title, Text } = Typography;

const TitleComponent = () => {
  return (
    <div id="title-component">
      <Row id="title-text" justify="center" align="middle">
        <Col>
          <Title id="title-main" level={2}>
            Super Chart
          </Title>
          <Text id="title-secondary" type="secondary">
            Unlock your data’s potential with captivating power.
          </Text>
        </Col>
      </Row>
      <Row id="metal-atom-container" justify="center" align="middle">
        <Col>
          <div id="metal-atom">
            {/* <img id="electric" src={electric} /> */}
            <div id="electric-container">
              <img id="electric-write" className="electric" src={electric} />
              <img id="electric-laser" className="electric" src={electric} />
            </div>
            <div id="grey-bar"></div>
            <div id="metal-atom-ball">
              <img src={metalAtom} alt="Metal Atom" />
              <div id="green-filter"></div>
            </div>
          </div>
        </Col>
      </Row>
      <div id="green-halo">
        <img src={haloBackground} alt="Green Halo Background" />
      </div>
    </div>
  );
};

export default TitleComponent;
