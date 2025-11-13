/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { render, screen } from "@testing-library/react";
import PluginPlayError from "./index";
describe("PluginPlayError", () => {
  test("renders the component without errors", () => {
    render(<PluginPlayError />);
  });
  test("displays the correct number of input feature files with errors", () => {
    const mockCalibrationState = {
      manualInputFilesError: ["error1", "error2"],
      autoInputFilesError: ["error3"],
    };
    render(<PluginPlayError />);
    const inputFeatureFilesErrorCount = screen.getByText(
      /Input Feature File\(\d+\)/
    );
    expect(inputFeatureFilesErrorCount).toHaveTextContent(
      "Input Feature File(3)"
    );
  });
  test("displays the correct number of target feature files with errors", () => {
    const mockCalibrationState = {
      manualTargetFilesError: ["error4"],
      autoTargetFilesError: [],
    };
    render(<PluginPlayError />);
    const targetFeatureFilesErrorCount = screen.getByText(
      /Target Feature File\(\d+\)/
    );
    expect(targetFeatureFilesErrorCount).toHaveTextContent(
      "Target Feature File(1)"
    );
  });
});
