import "./archive-table.scss";
import { Table, Anchor } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Typography } from "antd";

const { Text } = Typography;
interface DataType {
  key: string;
  prediction_lab: string;
  risk_level: string;
  quality_metric: string;
  product: string;
  date: string;
  time: string;
  score: any;
}

const columns: ColumnsType<DataType> = [
  {
    title: "Prediction/LAB",
    dataIndex: "prediction_lab",
    key: "prediction_lab",
  },
  {
    title: "Risk Level",
    dataIndex: "risk_level",
    key: "risk_level",
  },
  {
    title: "Quality Metric",
    dataIndex: "quality_metric",
    key: "quality_metric",
  },
  {
    title: "Product",
    dataIndex: "product",
    key: "product",
  },
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Time",
    dataIndex: "time",
    key: "time",
  },
  {
    title: "Score",
    dataIndex: "score",
    key: "score",
    render: (score: any) => {
      return score[1] === "High" ? (
        <Text type="danger">{score[0]} </Text>
      ) : (
        <Text type="success">{score[0]} </Text>
      );
    },
  },
  {
    title: "Chart",
    dataIndex: "chart",
    key: "chart",
    render: () => (
      <Anchor
        targetOffset={1}
        items={[{ key: "", href: "#", title: "View Chart" }]}
      />
    ),
  },
];

const data: DataType[] = [
  {
    key: "1",
    prediction_lab: "Prediction",
    risk_level: "High",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["300 kg/m3", "High"],
  },
  {
    key: "2",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "3",
    prediction_lab: "Prediction",
    risk_level: "High",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["300 kg/m3", "High"],
  },
  {
    key: "4",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "5",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "6",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "7",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "8",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "9",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "10",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "11",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "12",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "13",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "14",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "15",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
  {
    key: "16",
    prediction_lab: "Prediction",
    risk_level: "Low",
    quality_metric: "Density",
    product: "Lite Diesel",
    date: "12 Jan 2023",
    time: "2:30PM",
    score: ["600 kg/m3", "Low"],
  },
];

const ArchiveTable = () => {
  return (
    <>
      <Table
        className="archive-table-hc"
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 15 }}
      />
    </>
  );
};

export default ArchiveTable;
