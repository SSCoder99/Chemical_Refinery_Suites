import React from "react";
import { render, screen } from "@testing-library/react";
import PluginPlayContainer from "./index";
describe("PluginPlayContainer", () => {
  test("renders the component without errors", () => {
    render(
      <PluginPlayContainer
        setMInputFiles={jest.fn()}
        setMTargetFiles={jest.fn()}
        setAInputFiles={jest.fn()}
        setATargetFiles={jest.fn()}
        setMType={jest.fn()}
        setMUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
  });
  test("renders the correct tabs", () => {
    render(
      <PluginPlayContainer
        setMInputFiles={jest.fn()}
        setMTargetFiles={jest.fn()}
        setAInputFiles={jest.fn()}
        setATargetFiles={jest.fn()}
        setMType={jest.fn()}
        setMUsername={jest.fn()}
        typeValue=""
        usernameValue=""
      />
    );
    const tab1 = screen.getByText("Upload your own files");
    const tab2 = screen.getByText("Let us do it for you");
    expect(tab1).toBeInTheDocument();
    expect(tab2).toBeInTheDocument();
  });
});
