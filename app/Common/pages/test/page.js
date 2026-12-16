
"use client";

import React from "react";

import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  increment,
  decrement,
  reset
} from "@/Redux/feacture/counterSlice";

const Redux = () => {

  // Read counter value from Redux Store
  const count = useSelector(
    (state) => state.counter.value
  );

  // Dispatch actions
  const dispatch = useDispatch();
  console.log("Redux Store Count:", count);

  return (
    <div>
      <h1>Redux Counter</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        Increment +
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement -
      </button>

      <button onClick={() => dispatch(reset())}>
        Reset
      </button>

    </div>
  );
};

export default Redux;
