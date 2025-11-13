export class MovingAverageTool {
  static calculateMovingAverage = (point1: any, point2: any) => {
    const yAverage = (point1.y[0] + point2.y[0]) / 2;
    return { x: point2.x, y: [yAverage] };
  };

  static add = (
    setSuperChartState: any,
    chartName: string,
    averageBetweenPointsCallback: any = null
  ) => {
    setSuperChartState((prevState: any) => {
      const movingAverageChartName = chartName + " Moving Average";
      if (
        prevState.series.some(
          (series: any) => series.name === movingAverageChartName
        )
      ) {
        return prevState;
      }
      averageBetweenPointsCallback =
        averageBetweenPointsCallback || this.calculateMovingAverage;
      const lineSeriesData = prevState.series.find(
        (series: any) => series.name === chartName
      ).data;
      let movingAverageData: any[] = [lineSeriesData[0]];
      for (let i = 1; i < lineSeriesData.length; i++) {
        movingAverageData = movingAverageData.concat(
          averageBetweenPointsCallback(lineSeriesData[i - 1], lineSeriesData[i])
        );
      }
      return {
        series: [
          ...prevState.series,
          {
            name: movingAverageChartName,
            type: "line",
            data: movingAverageData,
          },
        ],
        options: {
          ...prevState.options,
          stroke: {
            ...prevState.options.stroke,
            width: [...prevState.options.stroke.width, 3],
            colors: [...prevState.options.stroke.colors, "green"],
            dashArray: [...prevState.options.stroke.dashArray, 0],
            curve: [...prevState.options.stroke.curve, "stepline"],
          },
          fill: {
            colors: [...prevState.options.fill.colors, "transparent"],
          },
        },
      };
    });
  };

  static remove = (setSuperChartState: any, chartName: string) => {
    setSuperChartState((prevState: any) => {
      const movingAverageChartName = chartName + " Moving Average";
      const seriesIndex = prevState.series.findIndex(
        (series: any) => series.name === movingAverageChartName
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

  static refresh = (
    setSuperChartState: any,
    chartName: string,
    averageBetweenPointsCallback: any
  ) => {
    this.remove(setSuperChartState, chartName);
    this.add(setSuperChartState, chartName, averageBetweenPointsCallback);
  };
}
export default MovingAverageTool;
