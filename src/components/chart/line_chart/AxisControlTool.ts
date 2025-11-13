export class AxisControlTool {
  static currentSettings: { minY: number; maxY: number } | null = null;

  static add = (
    superChartState: any,
    setSuperChartState: any,
    minY: number,
    maxY: number
  ) => {
    const self = AxisControlTool;

    if (!self.currentSettings) {
      self.currentSettings = {
        minY: superChartState.options.yaxis.min,
        maxY: superChartState.options.yaxis.max,
      };
    }

    // Adjust minY and maxY if they are out of range
    if (minY < self.currentSettings.minY) {
      minY = self.currentSettings.minY;
    }
    if (maxY > self.currentSettings.maxY) {
      maxY = self.currentSettings.maxY;
    }
    setSuperChartState((prevState: any) => {
      return {
        ...prevState,
        options: {
          ...prevState.options,
          yaxis: {
            ...prevState.options.yaxis,
            min: minY,
            max: maxY,
          },
        },
      };
    });
  };

  static remove = (setSuperChartState: any) => {
    const self = AxisControlTool;

    if (!self.currentSettings) {
      console.error("Current settings not initialized");
      return;
    }

    const { minY, maxY } = self.currentSettings;
    setSuperChartState((prevState: any) => {
      return {
        ...prevState,
        options: {
          ...prevState.options,
          yaxis: {
            ...prevState.options.yaxis,
            min: minY,
            max: maxY,
          },
        },
      };
    });
  };
}

export default AxisControlTool;
