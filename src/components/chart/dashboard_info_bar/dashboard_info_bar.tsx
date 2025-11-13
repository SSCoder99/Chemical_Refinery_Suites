/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { useEffect, useState } from "react";
import dateIcon from "../../../assets/images/BlackCalendar.svg";
import tagIcon from "../../../assets/images/tagicon.png";
import labIcon from "../../../assets/images/labicon.svg";
import percentIcon from "../../../assets/images/percenticon.svg";
import commentIcon from "../../../assets/images/commenticon.svg";
import closeIcon from "../../../assets/images/info_closeIcon.png";
import saveIcon from "../../../assets/images/saveicon.svg";
import predIcon from "../../../assets/images/predictionIcon.svg";
import gapIcon from "../../../assets/images/gapIcon.svg";
import "../dashboard_info_bar/dashboard_info_bar.scss";

const DashboardInfoBar = ({ selectedData, hideInfobar }: any) => {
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
      <div className="dash-infobar">
        <div className="dash-infobar-dateicon">
          <img src={dateIcon} alt="Date Icon" />
        </div>
        <div className="dash-infobar-text">
          Date and Time: {selectedData.dateTime}
        </div>
        <div className="dash-infobar-pipe1">|</div>
        <div className="dash-infobar-tagIcon">
          <img src={tagIcon} alt="Tag Icon" />
        </div>
        {/* {props?.dash-infobar?.pitag} */}
        <div className="dash-infobar-pitext">PI Tag: {selectedData.PITag} </div>
        <div className="dash-infobar-pipe2">|</div>
        {isPrediction && (
          <>
            <div className="dash-infobar-labIcon">
              <img src={labIcon} alt="Lab Icon" />
            </div>
            <div className="dash-infobar-labtext">
              Last Lab Result: {selectedData.labResult} PPM{" "}
            </div>
            <div className="dash-infobar-pipe3">|</div>
            <div className="dash-infobar-percentIcon">
              <img src={percentIcon} alt="percent Icon" />
            </div>
            <div className="dash-infobar-context">
              Confidence: {selectedData.confidence}%
            </div>
          </>
        )}
        {isPrediction === false && (
          <>
            <div className="dash-infobar-labIcon">
              <img src={predIcon} alt="Prediction Icon" />
            </div>
            <div className="dash-infobar-predtext">
              Prediction: {selectedData.prediction} PPM{" "}
            </div>
            <div className="dash-infobar-pred-pipe3">&nbsp;&nbsp;&nbsp;|</div>
            <div className="dash-infobar-gapIcon">
              <img src={gapIcon} alt="Gap Icon" />
            </div>
            <div className="dash-infobar-gaptext">
              Gap between: {selectedData.gapBetween} PPM{" "}
            </div>
          </>
        )}
        {/* <div className="dash-infobar-pipe4">|</div>
        <div className="dash-infobar-commentIcon">
          <img src={commentIcon} alt="Comment Icon" />
        </div>
        <div className="dash-infobar-commenttext">Leave a comment</div>
        <div className="dash-infobar-pipe5">|</div>
        <div className="dash-infobar-saveIcon">
          <img src={saveIcon} alt="Save Icon" />
        </div> 
        <div className="dash-infobar-savetext">Save chart</div> */}
        <div className="dash-infobar-closeIcon" onClick={() => hideInfobar()}>
          <img src={closeIcon} alt="Close Icon" />
        </div>
      </div>
    </>
  );
};

export default DashboardInfoBar;
