import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "../Redux/cartSlice";
const useCreateStore = configureStore({
  reducer: {
    cart: cartSlice,
  },
});
export default useCreateStore;
