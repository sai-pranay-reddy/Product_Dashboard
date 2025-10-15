import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface UserState {
  avatar: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: UserState = {
  avatar: null,
  status: 'idle',
  error: null,
};

export const fetchUserAvatar = createAsyncThunk('user/fetchUserAvatar', async () => {
  const response = await axios.get('https://randomuser.me/api/');
  return response.data.results[0].picture.large;
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserAvatar.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUserAvatar.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.avatar = action.payload;
      })
      .addCase(fetchUserAvatar.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch avatar';
      });
  },
});

export default userSlice.reducer;