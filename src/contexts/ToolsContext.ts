import React from "react";

export const ToolsContext = React.createContext<{
  toolData: any;
  setToolData: React.Dispatch<React.SetStateAction<any>>;
  changeActiveState: (toolId: string, isActive: boolean) => void;
}>({
  toolData: {},
  setToolData: () => {},
  changeActiveState: () => {},
});
