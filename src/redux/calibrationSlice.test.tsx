/* eslint-disable @typescript-eslint/no-unused-vars */
import { createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { RootState } from "../store/store";
import {
  calibrationSlice,
  fetchCalibrationDetails,
  cancelCalibrationAPI,
  setError,
  setClearState,
} from "./calibrationSlice";
import config from "../config/env/dev.env";

const { API_URL } = config;

jest.mock("axios");
describe("calibrationSlice", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  describe("reducers", () => {
    it("should set products", () => {
      const initialState = {
        products: [],
        targetFiles: [],
        inputFiles: [],
        autoTargetFiles: [],
        autoInputFiles: [],
        type: "",
        username: "",
        submitEnabled: false,
        error: null,
        mError: null,
        aError: null,
        autoTargetFilesError: [],
        autoInputFilesError: [],
        manualTargetFilesError: [],
        manualInputFilesError: [],
        fileLoading: false,
        timeLeft: "",
        labSampleTime: null,
        percentage: 1,
        status: "",
        refinery: "",
        getData: [],
        inputFilesVal: false,
        autoInputFilesVal: false,
        targetFilesVal: false,
        autoTargetFilesVal: false,
      };
      const action = calibrationSlice.actions.setProducts([
        "product1",
        "product2",
      ]);
      const state = calibrationSlice.reducer(initialState, action);
      expect(state.products).toEqual(["product1", "product2"]);
    });
  });
  describe("thunks", () => {
    const mockDispatch = jest.fn();
    const mockGetState = jest.fn();

    it("should fetch calibration details successfully", async () => {
      const mockResponseData = { getData: [{ id: 1, name: "Calibration 1" }] };
      const mockCalibrationState = { username: "admin", refinery: "dammam" };
      const mockAxiosPost = jest
        .spyOn(axios, "post")
        .mockResolvedValue({ data: mockResponseData });
      fetchCalibrationDetails();
      expect(mockAxiosPost).toHaveBeenCalledWith(
        `${API_URL}file/getByLocationAndUser`,
        mockCalibrationState
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        calibrationSlice.actions.setClearState()
      );
      expect(mockDispatch).toHaveBeenCalledWith(
        calibrationSlice.actions.setGetDataPer(mockResponseData.getData)
      );
    });
  });
});
