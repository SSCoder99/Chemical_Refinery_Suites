/* eslint-disable @typescript-eslint/no-unused-vars */
import { createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";

const initialState: any = {
  locationData: {},
  testTypeData: {},
  tabsData: {},
  chartsData: {},
  sensorImpactData: {},
};

export interface ILocation {
  value: string;
  label: string;
}
export interface ITestType {
  value: string;
  label: string;
}
export interface ITabsOptions {
  key: string;
  label: string;
}
export interface IChartResponse {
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
export interface ISensorImpact {
  _id: string;
  productName: string;
  sensorimpacts: [
    {
      _id: string;
      name: string;
      airesult: string;
      percentage: number;
    }
  ];
}

export type CommonState = {
  locationData: ILocation;
  testTypeData: ITestType;
  tabsData: ITabsOptions;
  chartsData: IChartResponse;
  sensorImpactData: ISensorImpact;
};

export const dashboardSlice = createSlice({
  name: "dashboardResponse",
  initialState,
  reducers: {
    getLocationData: (state, action: PayloadAction<CommonState>) => {
      //   console.log(action.payload);
      state.locationData = action?.payload;
    },

    getTestTypeData: (state, action: PayloadAction<CommonState>) => {
      //   console.log(action.payload);
      state.testTypeData = action?.payload;
    },

    getTabsData: (state, action: PayloadAction<CommonState>) => {
      //   console.log(action.payload);
      state.tabsData = action?.payload;
    },

    getChartData: (state, action: PayloadAction<CommonState>) => {
      //   console.log(action.payload);
      state.chartsData = action?.payload;
    },

    getSensorImpactData: (state, action: PayloadAction<CommonState>) => {
      //   console.log(action.payload);
      state.sensorImpactData = action?.payload;
    },
  },
});

export const {
  getLocationData,
  getTestTypeData,
  getTabsData,
  getChartData,
  getSensorImpactData,
} = dashboardSlice?.actions;

export default dashboardSlice?.reducer;
