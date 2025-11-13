import React from "react";
import "./tabs.scss";
export interface TabsProps {
  items: {
    key: string;
    label: string;
    children: React.ReactNode;
    style?: React.CSSProperties; // optional style property
  }[];
  activeTab: string;
  handleTabClick: (key: string) => void;
}
const Tabs = ({ items, activeTab, handleTabClick }: TabsProps) => {
  return (
    <div className="tabs-container">
      {" "}
      {items.map((item) => (
        <div
          key={item.key}
          className={`tab ${item.key === activeTab ? "active" : ""}`}
          style={item.style}
          onClick={() => handleTabClick(item.key)}
        >
          {" "}
          {item.label}{" "}
        </div>
      ))}{" "}
    </div>
  );
};
export default Tabs;
