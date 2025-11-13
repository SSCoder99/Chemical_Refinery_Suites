import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import navReducer from "../redux/nav_slice";
import calibrationReducer from "../redux/calibrationSlice";
import thunk from "redux-thunk";
import graphReducer from "../redux/graphSlice";
import dashboardReducer from "../redux/dashboard_slice";
import superChartReducer from "../redux/superchart_slice";

export const store = configureStore({
  reducer: {
    navBar: navReducer,
    calibration: calibrationReducer,
    graph: graphReducer,
    dashboardResponse: dashboardReducer,
    superChartResponse: superChartReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk),
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
