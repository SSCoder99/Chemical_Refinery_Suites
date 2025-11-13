/* eslint-disable @typescript-eslint/no-unused-vars */

interface ChartDataPoint {
  x: any;
  y: [number, number];
}
interface ChartSeries {
  name: string;
  type: string;
  data: ChartDataPoint[];
}
interface ChartOptions {
  [key: string]: any;
}
interface ChartState {
  series: ChartSeries[];
  options: ChartOptions;
}
type SetChartState = React.Dispatch<React.SetStateAction<ChartState>>;

export class DashboardConfidenceAreaTool {
  static add = (
    setChartState: any,
    chartName: string,
    rangeCallbackFunction: any = null
  ) => {
    setChartState((prevState: any) => {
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
          let resultPoint = JSON.parse(JSON.stringify(point));
          delete resultPoint.rangeName;
          const range = 0.5;
          resultPoint.y[0] -= range;
          resultPoint.y[1] += range;

          // console.log('range', point.y[0], resultPoint)
          return resultPoint;
        });
      const lineSeriesData = prevState.series.find(
        (series: any) => series.name === chartName
      )?.data;

      if (!prevState?.options?.stroke?.colors) debugger;

      prevState = {
        ...prevState,
        series: [
          ...prevState.series,
          {
            name: confidenceIntervalName,
            type: "rangeArea",
            data: lineSeriesData?.map((point: any) =>
              rangeCallbackFunction(point)
            ),
          },
        ],
        options: {
          ...prevState.options,
          chart: {
            ...prevState.options.chart,
            type: "rangeArea",
          },
          stroke: {
            ...prevState.options.stroke,
            colors: [...prevState.options.stroke.colors, "#EA642B"],
            curve: [...prevState.options.stroke.curve, "smooth"],
            width: [...prevState.options.stroke.width, 1],
            dashArray: [...prevState.options.stroke.dashArray, 2.5],
          },
          fill: {
            ...prevState.options.fill,
            colors: [...prevState.options.fill.colors, "#F0F0F0"],
            type: [...prevState.options.fill.type, "solid"],
          },
        },
      };
      return prevState;
    });
  };

  static remove = (setChartState: any, chartName: string) => {
    setChartState((prevState: any) => {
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

        let newFillType = [...prevState.options.fill.type];
        newFillType.splice(seriesIndex, 1);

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
              type: newFillType,
            },
          },
        };
      }
      return { ...prevState };
    });
  };

  static refreshAreaInterval = (
    setChartState: any,
    chartName: string,
    rangeCallbackFunction: any
  ) => {
    this.remove(setChartState, chartName);
    this.add(setChartState, chartName, rangeCallbackFunction);
  };

  static setVisibility = (
    setChartState: any,
    chartName: string,
    rangeCallbackFunction: any,
    visibility: boolean
  ) => {
    if (visibility) {
      this.add(setChartState, chartName, rangeCallbackFunction);
    } else {
      this.remove(setChartState, chartName);
    }
  };
}
export default DashboardConfidenceAreaTool;
