import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    // Add client-side slices here.
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;