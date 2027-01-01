import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ThemePreference } from "@/types";

interface ThemeState {
  preference: ThemePreference;
  /** False until the persisted preference has been read on the client. */
  hydrated: boolean;
}

const initialState: ThemeState = { preference: "system", hydrated: false };

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    hydrateTheme(state, action: PayloadAction<ThemePreference>) {
      state.preference = action.payload;
      state.hydrated = true;
    },
    setThemePreference(state, action: PayloadAction<ThemePreference>) {
      state.preference = action.payload;
    },
  },
});

export const themeActions = themeSlice.actions;
export default themeSlice.reducer;
