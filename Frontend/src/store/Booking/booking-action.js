
import { axiosInstance } from "../../utils/axios";
import {
    sendBookingRequest,
    setBookingDetails,
    setBookings,
    setBookingError
} from "./booking-slice";

export const fetchBookingDetails = (bookingId) => async (dispatch) => {
    try {
        dispatch(sendBookingRequest());

        const response = await axiosInstance.get(
            `/v1/rent/user/booking/${bookingId}`
        );

        dispatch(setBookingDetails(response.data.data));
    } catch (error) {
        dispatch(setBookingError(
            error.response?.data?.message || error.message
        ));
    }
};

export const fetchUserBookings = () => async (dispatch) => {
    try {
        dispatch(sendBookingRequest());

        const response = await axiosInstance.get(
            "/v1/rent/user/booking"
        );

        dispatch(setBookings(response.data.data.bookings));
    } catch (error) {
        dispatch(setBookingError(
            error.response?.data?.message || error.message
        ));
    }
};
