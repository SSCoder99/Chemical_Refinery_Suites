/* eslint-disable @typescript-eslint/no-unused-vars */
import "../line_chart/info_bar.scss";
import dateIcon from "../../../assets/images/BlackCalendar.svg";
import tagIcon from "../../../assets/images/tagicon.png";
import labIcon from "../../../assets/images/sc_labIcon.svg";
import percentIcon from "../../../assets/images/percenticon.svg";
import commentIcon from "../../../assets/images/commenticon.svg";
import closeIcon from "../../../assets/images/info_closeIcon.png";
import saveIcon from "../../../assets/images/saveicon.svg";
import predIcon from "../../../assets/images/predictionIcon.svg";
import gapIcon from "../../../assets/images/gapIcon.svg";
import { useEffect, useState } from "react";

export const InfoBarComponent = ({ selectedData, hideInfobar }: any) => {
  const [isPrediction, setIsPrediction] = useState(selectedData.isPrediction);
  // let selectedData: any = null;//props.selectedData;

  let props: any = {};
  useEffect(() => {
    setIsPrediction(selectedData.isPrediction);
    // console.log(Math.round(selectedData.y?.[0]));
  }, [selectedData]);
  return (
    <>
      <div className="infobar">
        <div className="infobar-dateicon">
          <img src={dateIcon} alt="Date Icon" />
        </div>
        <div className="infobar-text">
          Date and Time: {selectedData.dateTime}
        </div>
        <div className="infobar-pipe1">|</div>
        <div className="infobar-tagIcon">
          <img src={tagIcon} alt="Tag Icon" />
        </div>
        {/* {props?.infobar?.pitag} */}
        <div className="infobar-pitext">PI Tag: {selectedData.PITag} </div>
        <div className="infobar-pipe2">|</div>
        {isPrediction && (
          <>
            <div className="infobar-labIcon">
              <img src={labIcon} alt="Lab Icon" />
            </div>
            <div className="infobar-labtext">
              Last Lab Result: {selectedData.labResult} PPM{" "}
            </div>
            <div className="infobar-pipe3">|</div>
            <div className="infobar-percentIcon">
              <img src={percentIcon} alt="percent Icon" />
            </div>
            <div className="infobar-context">
              Confidence: {selectedData.confidence}%
            </div>
          </>
        )}
        {isPrediction === false && (
          <>
            <div className="infobar-labIcon">
              <img src={predIcon} alt="Prediction Icon" />
            </div>
            <div className="infobar-predtext">
              Prediction: {selectedData.prediction} PPM{" "}
            </div>
            <div className="infobar-pred-pipe3">&nbsp;&nbsp;&nbsp;|</div>
            <div className="infobar-gapIcon">
              <img src={gapIcon} alt="Gap Icon" />
            </div>
            <div className="infobar-gaptext">
              Gap between: {selectedData.gapBetween} PPM{" "}
            </div>
          </>
        )}

        {/* <div className="infobar-pipe4">|</div> */}

        {/* <div className="infobar-commentIcon">
          <img src={commentIcon} alt="Comment Icon" />
        </div>
        <div className="infobar-commenttext">Leave a comment</div>
        <div className="infobar-pipe5">|</div>
        <div className="infobar-saveIcon">
          <img src={saveIcon} alt="Save Icon" />
        </div>
        <div className="infobar-savetext">Save chart</div> */}

        <div className="infobar-closeIcon" onClick={() => hideInfobar()}>
          <img src={closeIcon} alt="Close Icon" />
        </div>
      </div>
    </>
  );
};
