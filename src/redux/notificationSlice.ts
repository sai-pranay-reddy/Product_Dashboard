import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotificationState {
  messages: string[];
}

const initialState: NotificationState = {
  messages: [],
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<string>) => {
      state.messages.push(action.payload);
    },
    removeNotification: (state, action: PayloadAction<number>) => {
      state.messages.splice(action.payload, 1);
    },
  },
});

export const { addNotification, removeNotification } = notificationSlice.actions;
export default notificationSlice.reducer;