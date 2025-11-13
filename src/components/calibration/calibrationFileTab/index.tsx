/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from "react";
import "./calibrationFile.scss";
import { Tabs, Col } from "antd";
import CalibrationFeatures from "../calibrationFeatures";
import CalibrationAuto from "../calibrationFileUpload/calibrationAuto";
import CalibrationManual from "../calibrationFileUpload/calibrationManual";
import {
  setProducts,
  setTargetFiles,
  setInputFiles,
  setType,
  setUsername,
} from "../../../redux/calibrationSlice";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import productsData from "../../../shared/products.json";
import axios from "axios";
import { useSelector } from "react-redux";
import { RootState } from "../../../store/store";

const CalibrationFile: React.FC = () => {
  const { TabPane } = Tabs;

  const onChange = (key: string) => {
    // console.log(key);
  };
  const dispatch = useAppDispatch();
  const storeState = useSelector((state: RootState) => state.calibration);
  useEffect(() => {
    // console.log("Current store state:", storeState);
  }, [storeState]); // run this function whenever the value of storeState changes
  const items = [
    {
      key: "1",
      tab: "Upload your own files",
      content: (
        <Col span={12}>
          <p>Content for Tab 1</p>
        </Col>
      ),
    },
    {
      key: "2",
      tab: "Let us do it for you",
      content: "Let us do it for you",
    },
  ];
  const startCalibration = () => {
    const products = selectedFeatures.map((id) => {
      const product = productsData.products.find(
        (feature: { id: string }) => feature.id === id
      );
      return product ? product.name : "";
    });

    const formData = new FormData();
    formData.append("products", JSON.stringify(products));
    formData.append("type", type);
    formData.append("username", username);
    formData.append("inputFiles", inputFiles[0]);

    formData.append("targetFiles", targetFiles[0]);

    const targetFilesreader = new FileReader();
    targetFilesreader.readAsDataURL(targetFiles[0]);
    targetFilesreader.onload = () => {
      const base64Stringtarget = targetFilesreader.result; // this is the Base64-encoded content of the file
      dispatch(
        setTargetFiles([
          {
            name: targetFiles[0].name,
            type: targetFiles[0].type,
            content: base64Stringtarget,
          },
        ])
      );
    };

    const inputFilesreader = new FileReader();
    inputFilesreader.readAsDataURL(inputFiles[0]);
    inputFilesreader.onload = () => {
      const base64Stringinput = inputFilesreader.result; // this is the Base64-encoded content of the file
      dispatch(
        setInputFiles([
          {
            name: inputFiles[0].name,
            type: inputFiles[0].type,
            content: base64Stringinput,
          },
        ])
      );
    };
    dispatch(setProducts(products));
    dispatch(setType(type));
    dispatch(setUsername(username));
    axios
      .post("/api/calibration", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(function (response) {
        // Handle success
        // console.log(response);
      })
      .catch(function (error) {
        // Handle error
        // console.log(error);
      });
  };
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [inputFiles, setSelectedInputFiles] = useState<any>([]);
  const [targetFiles, setSelectedTargetFiles] = useState<any>([]);
  const [type, setSelectedType] = useState<string>("type");
  const [username, setSelectedUsername] = useState<string>("username");
  return (
    <Tabs defaultActiveKey="1" onChange={onChange}>
      {items.map((item) => (
        <TabPane
          tab={item.tab}
          key={item.key}
          className={item.key === "1" ? "ant-tabs-tab-active" : ""}
        >
          {/* <CalibrationFeatures selectedFeatures={selectedFeatures} 
          setSelectedFeatures={setSelectedFeatures} /> */}
          {item.key === "1" ? (
            <CalibrationManual
              setInputFiles={setSelectedInputFiles}
              setTargetFiles={setSelectedTargetFiles}
              setType={setSelectedType}
              setUsername={setSelectedUsername}
              typeValue={type}
              usernameValue={username}
            />
          ) : (
            <CalibrationAuto />
          )}
          <div className="fileSubmit">
            <button
              type="button"
              className="startUpload"
              onClick={startCalibration}
            >
              Start
            </button>
          </div>
        </TabPane>
      ))}
    </Tabs>
  );
};

export default CalibrationFile;
