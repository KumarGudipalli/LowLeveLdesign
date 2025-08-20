import { configureStore } from "@reduxjs/toolkit"; 
import languageReducer  from "../redux/RootReducers/langReducer"
export const store = configureStore({
reducer : {
    language :   languageReducer
}
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;