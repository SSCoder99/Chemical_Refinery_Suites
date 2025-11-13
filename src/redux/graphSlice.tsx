/* eslint-disable @typescript-eslint/no-unused-vars */
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import { useState } from "react";
import config from "../config/env/dev.env";
import axios from "axios";

const { API_URL } = config;
export const graphSlice = createSlice({
  name: "graph",
  initialState: {
    data: null,
    zoom: 0,
    intervals: [
      { value: "1d", label: "1 Day" },
      { value: "1w", label: "1 Week" },
      { value: "3m", label: "3 Months" },
      { value: "1y", label: "1 Year" },
    ],
    tools: [
      { value: "toggleAnnotations", label: "Annotations" },
      { value: "zoom", label: "Zoom" },
      { value: "pan", label: "Pan" },
      { value: "reset", label: "Reset" },
    ],
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    },
    setZoom: (state, action) => {
      state.zoom = action.payload;
    },
    setIntervals: (state, action) => {
      // TODO: Change the graph data based on the selected interval
    },
    setTools: (state, action) => {
      // TODO: Handle the selected tool action
    },
  },
});

export const { setData, setZoom, setIntervals, setTools } = graphSlice.actions;

export const selectGraphData = (state: { graph: { data: any } }) =>
  state.graph.data;
export const selectZoom = (state: { graph: { zoom: any } }) => state.graph.zoom;
export const selectIntervals = (state: { graph: { intervals: any } }) =>
  state.graph.intervals;
export const selectTools = (state: { graph: { tools: any } }) =>
  state.graph.tools;

export default graphSlice.reducer;
