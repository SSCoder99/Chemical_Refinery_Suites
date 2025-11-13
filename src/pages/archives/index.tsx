import "./archives.scss";
import { Typography } from "antd";
import ArchiveTable from "./archive-table/archive-table";
const Archives = () => {
  const { Paragraph, Text } = Typography;
  return (
    <>
      <div className="archive_page">
        <div className="archive-header">
          <Paragraph className="archive-dec dec-font">
            We’ve got it all here
          </Paragraph>
          <Text className="archive-title">The Archives</Text>
          <Paragraph className="archive-dec">
            Easily find what you’re looking for through the filtration tool
          </Paragraph>
        </div>

        <div className="archive-table">
          <ArchiveTable />
        </div>
      </div>
    </>
  );
};

export default Archives;
