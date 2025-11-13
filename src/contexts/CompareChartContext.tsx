/* eslint-disable @typescript-eslint/no-unused-vars */
// CompareChartContext.tsx
import React, { createContext, useState } from "react";

interface CompareChartContextProps {
  compareChart: boolean;
  setCompareChart: React.Dispatch<React.SetStateAction<boolean>>;
}

export const CompareChartContext = createContext<CompareChartContextProps>({
  compareChart: false,
  setCompareChart: () => {},
});
