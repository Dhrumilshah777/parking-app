import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchSlotes = createAsyncThunk("slots/fetchSlotes", async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 101,
          vehicle: "Bike",
          vehNumber: "GJ-27-BK-5567",
          location: "adajan",
        },
        //{
        // id: 105,
        // vehicle: "Scooter",
        // vehNumber: "GJ-10-SC-4411",
        // location: "citylight",
        //},
      ]);
    }, 2000);
  });
});

const parkingSlice = createSlice({
  name: "slots",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {
    addSlot: (state, action) => {
      state.list.push(action.payload);
    },
    removeSlot: (state, action) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlotes.pending, (state) => {
        state.status = "Loading";
      })
      .addCase(fetchSlotes.fulfilled, (state, action) => {
        state.status = "Success";
        state.list = action.payload;
      })
      .addCase(fetchSlotes.rejected, (state) => {
        state.status = "Failed";
        state.error = "Failed to Load Slots";
      });
  },
});

export const { addSlot, removeSlot } = parkingSlice.actions;

const store = configureStore({
  reducer: {
    slots: parkingSlice.reducer,
  },
});

export default store;
