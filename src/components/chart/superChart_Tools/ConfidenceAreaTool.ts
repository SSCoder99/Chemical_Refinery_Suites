export class ConfidenceAreaTool {
  static add = (
    setSuperChartState: any,
    chartName: string,
    rangeCallbackFunction: any = null
  ) => {
    setSuperChartState((prevState: any) => {
      const confidenceIntervalName = chartName + " confidence interval";
      if (
        prevState.series.some(
          (series: any) => series.name === confidenceIntervalName
        )
      ) {
        return prevState;
      }

      rangeCallbackFunction =
        rangeCallbackFunction ||
        ((point: any) => {
          const y = point.y[0];
          const range = 0.5;
          return {
            x: point.x,
            y: [y - range, y + range],
          };
        });
      const lineSeriesData = prevState.series.find(
        (series: any) => series.name === chartName
      ).data;

      return {
        series: [
          ...prevState.series,
          {
            name: confidenceIntervalName,
            type: "rangeArea",
            data: lineSeriesData.map((point: any) =>
              rangeCallbackFunction(point)
            ),
          },
        ],
        options: {
          ...prevState.options,
          stroke: {
            ...prevState.options.stroke,
            colors: [...prevState.options.stroke.colors, "#EA642B"],
            curve: [...prevState.options.stroke.curve, "smooth"],
            width: [...prevState.options.stroke.width, 1],
            dashArray: [...prevState.options.stroke.dashArray, 2.5],
          },
          fill: {
            colors: [...prevState.options.fill.colors, "#F0F0F0"],
          },
        },
      };
    });
  };

  static remove = (setSuperChartState: any, chartName: string) => {
    setSuperChartState((prevState: any) => {
      const confidenceIntervalName = chartName + " confidence interval";
      const seriesIndex = prevState.series.findIndex(
        (series: any) => series.name === confidenceIntervalName
      );
      if (seriesIndex !== -1) {
        let newSeries = [...prevState.series];
        newSeries.splice(seriesIndex, 1);

        let newStrokeColors = [...prevState.options.stroke.colors];
        newStrokeColors.splice(seriesIndex, 1);

        let newStrokeCurve = [...prevState.options.stroke.curve];
        newStrokeCurve.splice(seriesIndex, 1);

        let newStrokeWidth = [...prevState.options.stroke.width];
        newStrokeWidth.splice(seriesIndex, 1);

        let newStrokeDashArray = [...prevState.options.stroke.dashArray];
        newStrokeDashArray.splice(seriesIndex, 1);

        let newFillColors = [...prevState.options.fill.colors];
        newFillColors.splice(seriesIndex, 1);

        return {
          ...prevState,
          series: newSeries,
          options: {
            ...prevState.options,
            stroke: {
              ...prevState.options.stroke,
              colors: newStrokeColors,
              curve: newStrokeCurve,
              width: newStrokeWidth,
              dashArray: newStrokeDashArray,
            },
            fill: {
              ...prevState.options.fill,
              colors: newFillColors,
            },
          },
        };
      }
      return { ...prevState };
    });
  };

  static refreshAreaInterval = (
    setSuperChartState: any,
    chartName: string,
    rangeCallbackFunction: any
  ) => {
    this.remove(setSuperChartState, chartName);
    this.add(setSuperChartState, chartName, rangeCallbackFunction);
  };

  static setVisibility = (
    setSuperChartState: any,
    chartName: string,
    rangeCallbackFunction: any,
    visibility: boolean
  ) => {
    if (visibility) {
      this.add(setSuperChartState, chartName, rangeCallbackFunction);
    } else {
      this.remove(setSuperChartState, chartName);
    }
  };
}
export default ConfidenceAreaTool;
