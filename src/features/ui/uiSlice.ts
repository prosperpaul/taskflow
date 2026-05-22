import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type StatusFilter = "all" | "completed" | "pending";

interface UiState {
  selectedUserId: number | "all";
  statusFilter: StatusFilter;
  search: string;
  darkMode: boolean;
  selectedTaskId: number | null;
}

const initialState: UiState = {
  selectedUserId: "all",
  statusFilter: "all",
  search: "",
  darkMode: false,
  selectedTaskId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setUserFilter(state, action: PayloadAction<number | "all">) {
      state.selectedUserId = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<StatusFilter>) {
      state.statusFilter = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    openTaskDetails(state, action: PayloadAction<number>) {
      state.selectedTaskId = action.payload;
    },
    closeTaskDetails(state) {
      state.selectedTaskId = null;
    },
  },
});

export const {
  setUserFilter,
  setStatusFilter,
  setSearch,
  toggleDarkMode,
  openTaskDetails,
  closeTaskDetails,
} = uiSlice.actions;
export default uiSlice.reducer;
