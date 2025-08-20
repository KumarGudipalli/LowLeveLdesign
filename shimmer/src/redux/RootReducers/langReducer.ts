import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface LanguageState {
  lang: string;
}

const initialState: LanguageState = {
  lang: "eng",
};

export const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.lang = action.payload;
    },
  },
});

// Export the action
export const { setLanguage } = languageSlice.actions;

// Export the reducer
export default languageSlice.reducer;
