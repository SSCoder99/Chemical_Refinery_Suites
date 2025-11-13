import React from "react";

interface ContextProps {
  chartState: any;
  setChartState: (value: any) => void;
}

// const ChartContext = React.createContext<ContextProps>();
export const DashboardContext = React.createContext<ContextProps>({
  chartState: {}, // Provide your default value
  setChartState: () => {}, // Provide a default function
});
