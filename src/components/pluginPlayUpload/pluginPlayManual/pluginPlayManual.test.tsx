import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { useDispatch } from "react-redux";
import PluginPlayManual from "./index";
import {
  setLabSampleTime,
  setSubmitEnabled,
} from "../../../redux/calibrationSlice";
jest.mock("react-redux", () => ({ useDispatch: jest.fn() }));
jest.mock("../../../redux/calibrationSlice", () => ({
  setLabSampleTime: jest.fn(),
  setSubmitEnabled: jest.fn(),
}));
describe("PluginPlayManual", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  test("renders the component without errors", () => {
    render(
      <PluginPlayManual
        setInputFiles={jest.fn()}
        setTargetFiles={jest.fn()}
        setType={jest.fn()}
        setUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
  });
  test("handles input file change correctly", () => {
    const setInputFilesMock = jest.fn();
    const dispatchMock = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(dispatchMock);
    render(
      <PluginPlayManual
        setInputFiles={setInputFilesMock}
        setTargetFiles={jest.fn()}
        setType={jest.fn()}
        setUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
    const inputFile = screen.getByLabelText("Upload the input feature file");
    const file = new File(["test"], "inputFile.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    fireEvent.change(inputFile, { target: { files: [file] } });
    expect(setInputFilesMock).toHaveBeenCalledTimes(1);
    expect(setInputFilesMock).toHaveBeenCalledWith([file]);
    expect(dispatchMock).toHaveBeenCalledTimes(1);
    expect(dispatchMock).toHaveBeenCalledWith(setSubmitEnabled(true));
  });
  test("handles target file change correctly", () => {
    const setTargetFilesMock = jest.fn();
    const dispatchMock = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(dispatchMock);
    render(
      <PluginPlayManual
        setInputFiles={jest.fn()}
        setTargetFiles={setTargetFilesMock}
        setType={jest.fn()}
        setUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
    const targetFile = screen.getByLabelText("Upload the target feature file");
    const file = new File(["test"], "targetFile.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    fireEvent.change(targetFile, { target: { files: [file] } });
    expect(setTargetFilesMock).toHaveBeenCalledTimes(1);
    expect(setTargetFilesMock).toHaveBeenCalledWith([file]);
    expect(dispatchMock).toHaveBeenCalledTimes(1);
    expect(dispatchMock).toHaveBeenCalledWith(setSubmitEnabled(true));
  });
  test("handles lab sample time change correctly", () => {
    const setLabSampleTimeMock = jest.fn();
    const dispatchMock = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(dispatchMock);
    render(
      <PluginPlayManual
        setInputFiles={jest.fn()}
        setTargetFiles={jest.fn()}
        setType={jest.fn()}
        setUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
    const labSampleTimeInput = screen.getByPlaceholderText("Hours");
    fireEvent.change(labSampleTimeInput, { target: { value: "24" } });
    expect(setLabSampleTimeMock).toHaveBeenCalledTimes(1);
    expect(setLabSampleTimeMock).toHaveBeenCalledWith("24");
    expect(dispatchMock).toHaveBeenCalledTimes(1);
    expect(dispatchMock).toHaveBeenCalledWith(setLabSampleTime("24"));
  });
});
