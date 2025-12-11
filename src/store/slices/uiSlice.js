import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  theme: 'dark',
  activeTab: 'generate'
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    }
  }
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setActiveTab
} = uiSlice.actions;

export default uiSlice.reducer;