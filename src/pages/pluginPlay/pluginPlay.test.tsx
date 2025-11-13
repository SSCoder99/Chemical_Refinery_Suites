import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import PluginPlay from "./index";
import { store } from "./../../store/store";
import PluginPlayContent from "../../components/pluginPlayContent";
import PluginPlayUpload from "../../components/pluginPlayUpload";
test("renders PluginPlay component", () => {
  render(
    <Provider store={store}>
      {" "}
      <PluginPlay />{" "}
    </Provider>
  );
  expect(screen.getByTestId("plugin-play-content")).toBeInTheDocument();
  expect(screen.getByTestId("plugin-play-upload")).toBeInTheDocument();
});
test("renders PluginPlayContent component", () => {
  render(
    <Provider store={store}>
      {" "}
      <PluginPlayContent />{" "}
    </Provider>
  );
});
test("renders PluginPlayUpload component", () => {
  render(
    <Provider store={store}>
      {" "}
      <PluginPlayUpload />{" "}
    </Provider>
  );
});
