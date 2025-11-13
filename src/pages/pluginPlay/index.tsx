import "../../index.scss";
import "./pluginPlay.scss";
import { Col, Row } from "antd";
import PluginPlayContent from "../../components/pluginPlayContent";
import PluginPlayUpload from "../../components/pluginPlayUpload";
const PluginPlay = () => {
  return (
    <div className="plugin-play-parent">
      <div className="plugin-play">
        <Row align="middle" className="plugin-play-main">
          <Col span={10} className="plugin-play-contents">
            <div
              className="plugin-play-content"
              data-testid="plugin-play-content"
            >
              <PluginPlayContent />
            </div>
          </Col>
          <Col span={12} style={{ marginRight: "2%" }}>
            <div className="plugin-play-file" data-testid="plugin-play-upload">
              <PluginPlayUpload />
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};
export default PluginPlay;
