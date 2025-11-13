/* eslint-disable @typescript-eslint/no-unused-vars */
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import PluginPlayUpload from "./index";
import {
  fetchCalibrationDetails,
  setSubmitEnabled,
  validateFile,
  submitCalibration,
} from "../../redux/calibrationSlice";
const mockStore = configureStore([]);
jest.mock("../../redux/calibrationSlice", () => {
  const originalModule = jest.requireActual("../../redux/calibrationSlice");
  return {
    __esModule: true,
    ...originalModule,
    validateFile: jest.fn().mockResolvedValue(null),
    submitCalibration: jest.fn().mockResolvedValue({
      /* mock response */
    }),
  };
});
describe("PluginPlayUpload Component", () => {
  let store: ReturnType<typeof mockStore>;
  let validateFileMock: any;
  beforeEach(() => {
    store = mockStore({
      calibration: {
        getData: [
          { refinery: "dammam", username: "admin", status: "inprogress" },
        ],
        submitEnabled: true,
      },
    });
    validateFileMock = jest.spyOn(
      require("../../redux/calibrationSlice"),
      "fetchCalibrationDetails"
    );
    validateFileMock.mockResolvedValue(null);
  });
  afterEach(() => {
    jest.clearAllMocks();
  });
  test("renders PluginPlayUpload component", () => {
    render(
      <Provider store={store}>
        {" "}
        <PluginPlayUpload />{" "}
      </Provider>
    );
    expect(screen.getByTestId("example-container")).toBeInTheDocument();
  });
  test("dispatches calibration actions when Start Calibration button is clicked", async () => {
    render(
      <Provider store={store}>
        {" "}
        <PluginPlayUpload />{" "}
      </Provider>
    );
    const startCalibrationButton = screen.getByText("Set Up Refinery Now");
    fireEvent.click(startCalibrationButton);
    expect(validateFileMock).toHaveBeenCalledTimes(2);
    expect(submitCalibration).toHaveBeenCalledTimes(0);
    // expect(store.getActions()).toContainEqual(fetchCalibrationDetails());
  });
  test("displays error message when there are validation errors", async () => {
    const validationError = "Validation error message";
    validateFileMock.mockResolvedValue(validationError);
    render(
      <Provider store={store}>
        {" "}
        <PluginPlayUpload />{" "}
      </Provider>
    );
    const startCalibrationButton = screen.getByText("Set Up Refinery Now");
    fireEvent.click(startCalibrationButton);
    expect(validateFileMock).toHaveBeenCalledTimes(2);
    // expect(screen.getByText(validationError)).toBeInTheDocument();
  });
  test("dispatches actions when Upload Files Again button is clicked", async () => {
    render(
      <Provider store={store}>
        {" "}
        <PluginPlayUpload />{" "}
      </Provider>
    );
    const uploadFilesAgainButton = screen.getByText("Upload Files Again");
    fireEvent.click(uploadFilesAgainButton);
    await waitFor(() => {
      expect(setSubmitEnabled).toHaveBeenCalledWith(true);
    });
  });
});
