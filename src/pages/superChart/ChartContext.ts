import React from "react";

interface ContextProps {
  superChartState: any;
  setSuperChartState: (value: any) => void;
}

// const ChartContext = React.createContext<ContextProps>();
const ChartContext = React.createContext<ContextProps>({
  superChartState: { options: {}, series: [] as any[] }, // Provide your default value
  setSuperChartState: () => {}, // Provide a default function
});

export default ChartContext;
