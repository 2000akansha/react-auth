// // redux/rootReducer.js
// import { combineReducers } from "@reduxjs/toolkit";
// import loadingSlice from "./slices/loadingSlice";
// import userDetailsSlice from "./slices/userDetailsSlice";

// const rootReducer = combineReducers({
//   loadingSlice, // <--- Renamed for clarity (optional, but good practice)
//   userDetailsSlice,

// });

// export default rootReducer;

// redux/rootReducer.js

// redux/rootReducer.js
import { combineReducers } from "@reduxjs/toolkit";
import loadingSlice from "./slices/loadingSlice";
import userDetailsSlice from "./slices/userDetailsSlice";
import propertySlice from "./slices/propertySlice";

const rootReducer = combineReducers({
  loadingSlice, // <--- Renamed for clarity (optional, but good practice)
  userDetailsSlice,
  propertySlice,
});

export default rootReducer;
