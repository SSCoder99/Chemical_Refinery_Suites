/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useEffect, useState } from "react";
import dateIcon from "../../../assets/images/BlackCalendar.svg";
import tagIcon from "../../../assets/images/tagicon.png";
import labIcon from "../../../assets/images/sc_labIcon.svg";
import percentIcon from "../../../assets/images/percenticon.svg";
import commentIcon from "../../../assets/images/commenticon.svg";
import closeIcon from "../../../assets/images/info_closeIcon.png";
import saveIcon from "../../../assets/images/saveicon.svg";
import predIcon from "../../../assets/images/predictionIcon.svg";
import gapIcon from "../../../assets/images/gapIcon.svg";
import "../line_chart/candlestick_infobar.scss";
import CandleUp from "../../../assets/images/candle_up.svg";
import CandleDown from "../../../assets/images/candle_down.svg";
import OpenCandle from "../../../assets/images/open_candle.svg";
import CloseCandle from "../../../assets/images/close_candle.svg";
import BlueArrow from "../../../assets/images/blueArrow.svg";
import { Col, Row } from "antd";

const CandleStickInfoBar = ({
  selectedData,
  hideInfobar,
  candleInfobarData,
  setCandleInfobarData,
}: any) => {
  const [isPrediction, setIsPrediction] = useState(selectedData.isPrediction);
  // let selectedData: any = null;//props.selectedData;

  let props: any = {};
  useEffect(() => {
    setIsPrediction(selectedData.isPrediction);
    // console.log(Math.round(selectedData.y?.[0]));
  }, [selectedData]);

  //   JSX Starts Here :::
  return (
    <>
      <div>
        <Row justify="center" className="candle-infobar">
          <Col span={6}>
            <div className="candle-infobar-dateicon">
              <img src={dateIcon} alt="Date Icon" />
            </div>
            <div className="candle-infobar-text">
              Date and Time : &nbsp;<b>{selectedData.dateTime} </b>
              {/* - {candleInfobarData?.range} */}
            </div>
            {/* <div className="candle-infobar-pipe1">|</div> */}
            {/* {candleInfobarData?.range} */}
          </Col>

          <Col span={4}>
            <div className="candle-infobar-tagIcon">
              <img src={CandleUp} alt="CandleUp" />
            </div>
            <div className="candle-infobar-pitext">
              Highest Value : &nbsp;
              <b>{candleInfobarData?.high.toFixed(2)} PPM</b>
              {/* <span style={{color: "blue", fontWeight: "600", fontSize: "16px", marginLeft: "10px"}}> Check it out{" "}
              </span>
              <span style={{ marginLeft: "7px" }}>
                <img src={BlueArrow} alt="BlueArrow" />
              </span> */}
            </div>
            {/* <div className="candle-infobar-pipe2">|</div> */}
          </Col>

          <Col span={4}>
            <div className="candle-infobar-labIcon">
              <img src={CandleDown} alt="CandleDown" />
            </div>
            <div className="candle-infobar-labtext">
              Lowest Value : &nbsp;
              <b>{candleInfobarData?.low.toFixed(2)} PPM</b>
              {/* <span
                style={{ color: "blue", fontWeight: "600", fontSize: "16px",  marginLeft: "10px", }} >
                Check it out{" "}
              </span>
              <span style={{ marginLeft: "7px" }}> <img src={BlueArrow} alt="BlueArrow" /> </span> */}
            </div>

            {/* <div className="candle-infobar-pipe3">|</div> */}
          </Col>

          <Col span={4}>
            <div className="candle-infobar-gapIcon">
              <img src={OpenCandle} alt="Comment Icon" />
            </div>
            <div className="candle-infobar-gaptext">
              Open Value : &nbsp;<b>{candleInfobarData?.open.toFixed(2)} PPM</b>
            </div>
            {/* <div className="candle-infobar-pipe4">|</div> */}
          </Col>

          <Col span={4}>
            <div className="candle-infobar-commentIcon">
              <img src={CloseCandle} alt="Save Icon" />
            </div>
            <div className="candle-infobar-commenttext">
              Close Value : &nbsp;
              <b>{candleInfobarData?.close.toFixed(2)} PPM</b>
            </div>

            <div
              className="candle-infobar-closeIcon"
              onClick={() => hideInfobar()}
            >
              <img src={closeIcon} alt="Close Icon" />
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default CandleStickInfoBar;
