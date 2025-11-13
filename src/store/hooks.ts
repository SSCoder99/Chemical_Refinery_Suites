import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatchAndSelector = (
  selector: (state: RootState) => unknown
): [ReturnType<typeof useDispatch>, ReturnType<typeof selector>] => {
  const dispatch = useDispatch();
  const selectedValue = useSelector(selector);
  return [dispatch, selectedValue];
};
