
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    bookings: [],
    bookingDetails: {},
    loading: false,
    error: null
};

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {
        sendBookingRequest(state) {
            state.loading = true;
            state.error = null;
        },

        setBookings(state, action) {
            state.bookings = action.payload || [];
            state.loading = false;
            state.error = null;
        },

        addBooking(state, action) {
            state.bookings.push(action.payload);
        },

        setBookingDetails(state, action) {
            state.bookingDetails = action.payload?.bookings || action.payload || {};
            state.loading = false;
            state.error = null;
        },

        setBookingError(state, action) {
            state.error = action.payload;
            state.loading = false;
        }
    }
});

export const {
    sendBookingRequest,
    setBookings,
    addBooking,
    setBookingDetails,
    setBookingError
} = bookingSlice.actions;

export default bookingSlice;
