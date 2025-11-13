/* eslint-disable @typescript-eslint/no-unused-vars */

import { createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";

const initialState: any = {
  superChartData: {},
};

export interface ISuperChartResponse {
  airesults: [
    {
      timeStamp: string;
      target: number;
      _id: string;
      linearPrediction: number;
      prediction: number;
    }
  ];
  sensor: {
    _id: string;
    name: string;
    location: string;
    product: string;
    testType: number;
    upperThreshold: number;
    lowerThreshold: number;
  };
  predictionAvg: {
    _id: string;
    avg_val: number;
  };
}
export interface ICompareChartResponse {
  airesults: [
    {
      timeStamp: string;
      target: number;
      _id: string;
      linearPrediction: number;
      prediction: number;
    }
  ];
  sensor: {
    _id: string;
    name: string;
    location: string;
    product: string;
    testType: number;
    upperThreshold: number;
    lowerThreshold: number;
  };
  predictionAvg: {
    _id: string;
    avg_val: number;
  };
}
export type CommonState = {
  superChartData: ISuperChartResponse;
  compareChartData: ICompareChartResponse;
};

export const superChartSlice = createSlice({
  name: "superChartResponse",
  initialState,
  reducers: {
    getSuperChartData: (state, action: PayloadAction<CommonState>) => {
      // console.log(action?.payload);
      state.superChartData = action?.payload;
    },
    getCompareChartData: (state, action: PayloadAction<CommonState>) => {
      // console.log(action?.payload);
      state.compareChartData = action?.payload;
    },
  },
});

export const { getSuperChartData, getCompareChartData } =
  superChartSlice?.actions;

export default superChartSlice?.reducer;
