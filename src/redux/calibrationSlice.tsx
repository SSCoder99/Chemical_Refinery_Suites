/* eslint-disable @typescript-eslint/no-unused-vars */
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as XLSX from "xlsx";
import { RootState } from "../store/store";
import { useState } from "react";
import config from "../config/env/dev.env";
import axios from "axios";
const { API_URL } = config;
interface getResult {
  _id: string;
  aInputFile: string;
  aTargetFile: string;
  actionType: string;
  createdAt: string;
  errorStatus: string;
  errors: string[];
  fileName: string;
  fileType: string;
  labSampleTime: string;
  mInputFile: string;
  mTargetFile: string;
  ocrID: string;
  ocrStatus: string;
  percentage: number;
  refinery: string;
  role: string;
  status: string;
  timeLeft: string;
  updatedAt: string;
  username: string;
  inputFilesVal: Boolean;
  autoInputFilesVal: Boolean;
  targetFilesVal: Boolean;
  autoTargetFilesVal: Boolean;
  inprogressList: [];
  errorList: [];
}
interface CalibrationState {
  products: any[];
  targetFiles: File[];
  inputFiles: File[];
  autoTargetFiles: File[];
  autoInputFiles: File[];
  type: string;
  username: string;
  submitEnabled: boolean;
  error: string | null;
  mError: string | null;
  aError: string | null;
  manualTargetFilesError: string[];
  manualInputFilesError: string[];
  autoTargetFilesError: string[];
  autoInputFilesError: string[];
  fileLoading: boolean;
  timeLeft: string;
  labSampleTime: string | null;
  percentage: Number;
  status: string;
  refinery: string;
  getData: getResult[];
  inputFilesVal: Boolean;
  autoInputFilesVal: Boolean;
  targetFilesVal: Boolean;
  autoTargetFilesVal: Boolean;
}
const initialState: CalibrationState = {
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
  percentage: 0,
  status: "",
  refinery: "",
  getData: [],
  inputFilesVal: false,
  autoInputFilesVal: false,
  targetFilesVal: false,
  autoTargetFilesVal: false,
};
export const calibrationSlice = createSlice({
  name: "calibration",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<any[]>) => {
      state.products = action.payload;
    },
    setTargetFiles: (state, action: PayloadAction<any>) => {
      state.targetFiles = action.payload;
    },
    setInputFiles: (state, action: PayloadAction<any>) => {
      state.inputFiles = action.payload;
    },
    setAutoTargetFiles: (state, action: PayloadAction<any>) => {
      state.autoTargetFiles = action.payload;
    },
    setAutoInputFiles: (state, action: PayloadAction<any>) => {
      state.autoInputFiles = action.payload;
    },
    setAutoTargetFilesError: (state, action: PayloadAction<any>) => {
      state.autoTargetFilesError = action.payload;
    },
    setAutoInputFilesError: (state, action: PayloadAction<any>) => {
      state.autoInputFilesError = action.payload;
    },
    setManualTargetFilesError: (state, action: PayloadAction<any>) => {
      state.manualTargetFilesError = action.payload;
    },
    setManualInputFilesError: (state, action: PayloadAction<any>) => {
      state.manualInputFilesError = action.payload;
    },
    setType: (state, action: PayloadAction<string>) => {
      state.type = action.payload;
    },
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      // state.submitEnabled = false;
    },
    setFileLoading: (state, action) => {
      state.fileLoading = action.payload;
    },
    setSubmitEnabled: (state, action) => {
      //  state.submitEnabled = action.payload;
      // console.log(state.inputFilesVal,state.targetFilesVal,action.payload,!!state.inputFilesVal && !!state.targetFilesVal)
      state.submitEnabled =
        (!!state.inputFilesVal && !!state.targetFilesVal) ||
        (!!state.autoInputFilesVal && !!state.autoTargetFilesVal);
    },

    setInputFilesVal: (state, action) => {
      state.inputFilesVal = action.payload;
    },
    setTargetFilesVal: (state, action) => {
      state.targetFilesVal = action.payload;
    },

    setAutoInputFilesVal: (state, action) => {
      state.autoInputFilesVal = action.payload;
    },
    setAutoTargetFilesVal: (state, action) => {
      state.autoTargetFilesVal = action.payload;
    },

    setClearError: (state, action: PayloadAction<any>) => {
      state.error = action.payload;
    },
    setClearState: (state) => {
      Object.assign(state, initialState);
    },
    setClearProducts: (state) => {
      state.products = [];
    },
    setGetDataTimeLeft: (state, action: PayloadAction<any>) => {
      state.getData[0].timeLeft = action.payload;
    },
    setGetDataPer: (state, action: PayloadAction<any>) => {
      state.getData[0].percentage = action.payload;
    },
    setGetDataInpCardStatus: (state, action: PayloadAction<any>) => {
      state.getData[0].inprogressList = action.payload;
    },
    setTimeLeft: (state, action) => {
      state.timeLeft = action.payload;
    },
    setPercentage: (state, action) => {
      state.percentage = action.payload;
    },
    setGetDataStatus: (state, action) => {
      state.getData[0].status = action.payload;
    },
    setLabSampleTime: (state, action) => {
      state.labSampleTime = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCalibrationDetails.fulfilled, (state, action) => {
        const { getData, ...rest } = action.payload;
        state.getData = getData;
        Object.assign(state, rest);
        state.error = null;
      })
      .addCase(fetchCalibrationDetails.rejected, (state, action) => {
        state.error = action.error.message ? action.error.message : "";
      })
      .addCase(cancelCalibrationAPI.fulfilled, (state, action) => {
        const { getData, ...rest } = action.payload;
        state.getData = getData;
        Object.assign(state, rest);
        state.error = null;
      })
      .addCase(cancelCalibrationAPI.rejected, (state, action) => {
        state.error = action.error.message ? action.error.message : "";
      })
      .addCase(doneCalibrationAPI.fulfilled, (state, action) => {
        const { getData, ...rest } = action.payload;
        state.getData = getData;
        Object.assign(state, rest);
        state.error = null;
      })
      .addCase(doneCalibrationAPI.rejected, (state, action) => {
        state.error = action.error.message ? action.error.message : "";
      });
  },
});
const MAX_FILENAME_LENGTH = 21;
const MAX_FILE_SIZE = 1_000_000_000; // 1GB in bytes
/* validate file*/
export const validateFile = async (file: File | undefined) => {
  let fileError = "";
  if (!file) {
    return undefined;
  }
  // Check filename length
  if (file.name.length > MAX_FILENAME_LENGTH) {
    fileError += file.name + ":Filename is too long<*>";
  }
  // Check file size
  if (file.size === 0) {
    fileError += file.name + ":File size must be greater than 0<*>";
  } else if (file.size > MAX_FILE_SIZE) {
    fileError += file.name + ":File size must be less than 1GB<*>";
  }
  // Check file type
  if (
    file.type !==
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    fileError +=
      file.name + ":Invalid file type. Only xlsx files are accepted<*>";
  }
  return fileError;
};
export const calibrationStates = (state: RootState) => state.calibration;
export const {
  setProducts,
  setTargetFiles,
  setInputFiles,
  setType,
  setUsername,
  setError,
  setClearError,
  setClearState,
  setClearProducts,
  setFileLoading,
  setAutoTargetFiles,
  setAutoInputFiles,
  setAutoTargetFilesError,
  setAutoInputFilesError,
  setManualInputFilesError,
  setManualTargetFilesError,
  setSubmitEnabled,
  setGetDataStatus,
  setGetDataTimeLeft,
  setGetDataPer,
  setGetDataInpCardStatus,
  setLabSampleTime,
  setInputFilesVal,
  setTargetFilesVal,
  setAutoTargetFilesVal,
  setAutoInputFilesVal,
} = calibrationSlice.actions;
/* submit calibration*/
export const submitCalibration = createAsyncThunk(
  "calibration/submitCalibration",
  async (value: any, { dispatch, getState }) => {
    await dispatch(setError(value));
    const newCalibrationState = (
      getState() as { calibration: CalibrationState }
    ).calibration;
    return newCalibrationState;
  }
);
/* onsubmit calibration call by api*/
export const submitCalibrationAPI = createAsyncThunk(
  "calibration/submitCalibrationAPI",
  async (formData: any) => {
    // console.log(formData);
    const response = await axios.post(`${API_URL}file/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  }
);
/* fetch calibration details by api*/
export const fetchCalibrationDetails = createAsyncThunk(
  "calibration/fetchDetails",
  async (_, { dispatch, getState }) => {
    let valueLocalStg = JSON.parse(localStorage.getItem("userDetails") || "{}");

    const { username, refinery } = (getState() as RootState).calibration;
    const formData = {
      username: "admin",
      location: valueLocalStg.location._id,
    };
    const response = await axios.post(
      `${API_URL}file/getByLocationAndUser`,
      formData
    );
    await dispatch(calibrationSlice.actions.setClearState());
    // console.log(calibrationSlice);
    if (!response.data) {
      dispatch(calibrationSlice.actions.setError(response.data));
      throw new Error("Failed to fetch calibration details");
    } else {
      const currentCalibrationState: CalibrationState = (
        getState() as RootState
      ).calibration;
      const newCalibrationState = {
        ...currentCalibrationState,
        getData: response.data,
      };
      // console.log("newCalibrationState", newCalibrationState);
      return newCalibrationState;
    }
  }
);

/* cancel calibration  by api*/
export const cancelCalibrationAPI = createAsyncThunk(
  "calibration/cancelCalibrationAPI",
  async (formData: any, { dispatch, getState }) => {
    // console.log(formData);
    const response = await axios.put(`${API_URL}file/cancelUpload`, {
      status: formData.status,
      ocrID: formData.ocrID,
    });
    if (!response.data) {
      dispatch(calibrationSlice.actions.setError(response.data));
      throw new Error("Failed to fetch calibration details");
    } else {
      const currentCalibrationState: CalibrationState = (
        getState() as RootState
      ).calibration;
      const newCalibrationState = {
        ...currentCalibrationState,
        getData: response.data.fileData,
      };
      // console.log("newCalibrationState", newCalibrationState);
      return newCalibrationState;
    }
  }
);

/* done calibration  by api*/
export const doneCalibrationAPI = createAsyncThunk(
  "calibration/doneCalibrationAPI",
  async (formData: any, { dispatch, getState }) => {
    // console.log(formData);
    const response = await axios.put(`${API_URL}file/cancelUpload`, {
      status: formData.status,
      ocrID: formData.ocrID,
    });
    if (!response.data) {
      dispatch(calibrationSlice.actions.setError(response.data));
      throw new Error("Failed to fetch calibration details");
    } else {
      const currentCalibrationState: CalibrationState = (
        getState() as RootState
      ).calibration;
      const newCalibrationState = {
        ...currentCalibrationState,
        getData: response.data.fileData,
      };
      // console.log("newCalibrationState", newCalibrationState);
      return newCalibrationState;
    }
  }
);

export default calibrationSlice.reducer; // export only the reducer
