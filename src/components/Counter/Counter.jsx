import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../../redux/slices/counter.slice";

export default function Counter() {
  const { value } = useSelector((store) => store.counter);
  // Returns the dispatch function from the Redux store.
  const dispatcher = useDispatch();
  return (
    <div className="p-8 w-full max-w-sm mx-auto bg-white rounded-xl shadow-2xl space-y-6 transform hover:scale-[1.02] transition duration-300">
      <h1 className="text-3xl font-extrabold text-gray-800 text-center border-b pb-3 mb-4">
        React-Redux Counter
      </h1>

      {/* State Display */}
      <div className="flex justify-center items-center">
        <div className="text-7xl font-mono p-4 w-40 h-40 flex items-center justify-center bg-indigo-100 text-indigo-700 rounded-full shadow-inner border-4 border-indigo-200">
          {value}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="space-y-4 pt-4">
        {/* Increment/Decrement Row */}
        <div className="flex justify-between space-x-4">
          <button
            onClick={() => dispatcher(decrement())}
            className="flex-1 py-3 px-6 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-4 focus:ring-red-300 transition duration-150 transform hover:scale-[1.05]"
            aria-label="Decrement value"
          >
            Decrement (-)
          </button>
          <button
            onClick={() => dispatcher(increment())}
            className="flex-1 py-3 px-6 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300 transition duration-150 transform hover:scale-[1.05]"
            aria-label="Increment value"
          >
            Increment (+)
          </button>
        </div>

        {/* Custom Increment Button */}
        <button
          onClick={() => dispatcher(reset())}
          className="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-150 transform hover:scale-[1.02]"
        >
          Reset
        </button>
      </div>

      <p className="text-xs text-center text-gray-400 pt-2 italic">
        State managed by Redux Core.
      </p>
    </div>
  );
}
