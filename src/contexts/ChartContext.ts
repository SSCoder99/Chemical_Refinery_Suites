import React from "react";

interface ContextProps {
  superChartState: any;
  setSuperChartState: (value: any) => void;
}

// const ChartContext = React.createContext<ContextProps>();
export const ChartContext = React.createContext<ContextProps>({
  superChartState: {}, // Provide your default value
  setSuperChartState: () => {}, // Provide a default function
});
