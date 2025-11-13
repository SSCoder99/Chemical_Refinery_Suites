import "./pluginPlayError.scss";
import { Tabs } from "antd";
import type { TabsProps } from "antd";
import { Typography } from "antd";
import { useAppSelector } from "../../store/hooks";
import TargetFeature from "./targetFeature";
import InputFeature from "./inputFeature";
const PluginPlayError = () => {
  const { Text } = Typography;
  const calibrationState = useAppSelector((state) => state.calibration);
  const items: TabsProps["items"] = [
    {
      key: "1",
      label: `Input Feature File(${
        calibrationState.manualInputFilesError.length +
        calibrationState.autoInputFilesError.length
      })`,
      children: <InputFeature />,
    },
    {
      key: "2",
      label: `Target Feature File(${
        calibrationState.manualTargetFilesError.length +
        calibrationState.autoTargetFilesError.length
      }
            )`,
      children: <TargetFeature />,
    },
  ];
  const onChange = (key: string) => {};
  return (
    <div className="erro-container">
      <div className="err-main-container">
        <Text className="erro-text1">Let’s try again</Text>
        <Text className="erro-text2">
          We’ve found the below
          <span className="err-col"> errors </span> in your files
        </Text>
        <Text className="erro-text3">
          Please resolve the errors below and upload your files again to move
          forward.{" "}
        </Text>
        <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
      </div>
    </div>
  );
};
export default PluginPlayError;
