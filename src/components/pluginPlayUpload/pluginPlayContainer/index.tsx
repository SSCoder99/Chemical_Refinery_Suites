import React, { useState, useEffect, useCallback } from "react";
import "./pluginPlayContainer.scss";
import { Tabs, Col } from "antd";
import PluginPlayManual from "../pluginPlayManual";
import PluginPlayAuto from "../pluginPlayAuto";
interface Props {
  setMInputFiles: (files: File[]) => void;
  setMTargetFiles: (files: File[]) => void;
  setAInputFiles: (files: File[]) => void;
  setATargetFiles: (files: File[]) => void;
  setMType: (type: string) => void;
  setMUsername: (username: string) => void;
  typeValue: string;
  usernameValue: string;
}
const PluginPlayContainer: React.FC<Props> = ({
  setMInputFiles,
  setMTargetFiles,
  setAInputFiles,
  setATargetFiles,
  setMType,
  setMUsername,
  typeValue,
  usernameValue,
}) => {
  const { TabPane } = Tabs;
  const [inputFiles, setSelectedInputFiles] = useState<any>([]);
  const [targetFiles, setSelectedTargetFiles] = useState<any>([]);
  const [inputAFiles, setSelectedAInputFiles] = useState<any>([]);
  const [targetAFiles, setSelectedATargetFiles] = useState<any>([]);
  const [type, setSelectedType] = useState<string>("type");
  const [username, setSelectedUsername] = useState<string>("username");
  const memoizedSetMInputFiles = useCallback(
    (files: File[]) => {
      setMInputFiles(files);
    },
    [setMInputFiles]
  );
  const memoizedSetMTargetFiles = useCallback(
    (files: File[]) => {
      setMTargetFiles(files);
    },
    [setMTargetFiles]
  );
  useEffect(() => {
    memoizedSetMInputFiles(inputFiles);
    memoizedSetMTargetFiles(targetFiles);
  }, [
    inputFiles,
    targetFiles,
    memoizedSetMInputFiles,
    memoizedSetMTargetFiles,
  ]);
  useEffect(() => {
    memoizedSetMInputFiles(inputFiles);
  }, [inputFiles, memoizedSetMInputFiles]);
  const memoizedSetAInputFiles = useCallback(
    (files: File[]) => {
      setAInputFiles(files);
    },
    [setAInputFiles]
  );
  const memoizedSetATargetFiles = useCallback(
    (files: File[]) => {
      setATargetFiles(files);
    },
    [setATargetFiles]
  );
  useEffect(() => {
    memoizedSetAInputFiles(inputAFiles);
    memoizedSetATargetFiles(targetAFiles);
  }, [
    inputAFiles,
    targetAFiles,
    memoizedSetAInputFiles,
    memoizedSetATargetFiles,
  ]);
  useEffect(() => {
    memoizedSetAInputFiles(inputAFiles);
  }, [inputAFiles, memoizedSetAInputFiles]);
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
  return (
    <Tabs defaultActiveKey="1">
      {items.map((item) => (
        <TabPane
          tab={item.tab}
          key={item.key}
          className={item.key === "1" ? "ant-tabs-tab-active-p" : ""}
        >
          {item.key === "1" ? (
            <PluginPlayManual
              setInputFiles={setSelectedInputFiles}
              setTargetFiles={setSelectedTargetFiles}
              setType={setSelectedType}
              setUsername={setSelectedUsername}
              typeValue={type}
              usernameValue={username}
            />
          ) : (
            <PluginPlayAuto
              setAutoInputFiles={setSelectedAInputFiles}
              setAutoTargetFiles={setSelectedATargetFiles}
              setType={setSelectedType}
              setUsername={setSelectedUsername}
              typeValue={type}
              usernameValue={username}
            />
          )}
        </TabPane>
      ))}
    </Tabs>
  );
};
export default PluginPlayContainer;
