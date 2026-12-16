import {configureStore} from "@reduxjs/toolkit";
import counterReducer from "./feacture/counterSlice";
const savedValue =
  typeof window !== "undefined"
    ? localStorage.getItem("counter")
    : null;
const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
  preloadedState:{
    counter:{
     value: savedValue !== null
        ? Number(savedValue)
        : 0,
    }
  }
  
});
if (typeof window !== "undefined") {
  store.subscribe(() => {
    const state = store.getState();

    localStorage.setItem(
      "counter",
      state.counter.value
    );
  });
}
export default store;
