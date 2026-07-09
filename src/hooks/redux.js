import { useDispatch, useSelector } from "react-redux";

// Hooks to access the Redux store.
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
