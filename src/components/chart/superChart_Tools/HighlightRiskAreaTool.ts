export class HighlightRiskAreasTool {
  static add = (
    setSuperChartState: any,
    lowerLimit: number,
    upperLimit: number
  ) => {
    // console.log(lowerLimit, upperLimit);
    const THRESHOLD = 9000;
    setSuperChartState((prevState: any) => ({
      ...prevState,
      options: {
        ...prevState.options,
        annotations: {
          ...prevState.options.annotations,
          yaxis: [
            {
              y: upperLimit,
              y2: THRESHOLD,
              borderColor: "#CE1E06",
             fillColor: "#EA642B",    // ce1e060a
              opacity: 0.1,
              strokeDashArray: 5,
            },
            {
              y: lowerLimit,
              y2: -THRESHOLD,
              borderColor: "#CE1E06",
              fillColor: "#EA642B",
              opacity: 0.1,
              strokeDashArray: 5,
            },
          ],
        },
      },
    }));
  };

  static remove = (setSuperChartState: any) => {
    setSuperChartState((prevState: any) => ({
      ...prevState,
      options: {
        ...prevState.options,
        annotations: {
          ...prevState.options.annotations,
          yaxis: [],
        },
      },
    }));
  };
}

export default HighlightRiskAreasTool;
