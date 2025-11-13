import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { DataPoint } from "./types";

export const fetchDummyData = createAsyncThunk<DataPoint[]>(
  "chart/fetchDummyData",
  async () => {
    const response = await axios.get("https://api.example.com/dummydata");
    return response.data;
  }
);
