
import React, { useEffect } from "react";
import "../../css/MyBookings.css";
import ProgressSteps from "../ProgressSteps";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBookingDetails,
  fetchUserBookings,
} from "../../store/Booking/booking-action";
import LoadingSpinner from "../LoadingSpinner";

const MyBookings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { bookings = [], loading } = useSelector(
    (state) => state.booking
  );

  useEffect(() => {
    dispatch(fetchUserBookings());
  }, [dispatch]);

  const handleBookingClick = (bookingId) => {
    dispatch(fetchBookingDetails(bookingId));
    navigate(`/user/mybookings/${bookingId}`);
  };

  return (
    <>
      <ProgressSteps />

      <div className="wow">
        <h2 className="mb-4">My Bookings</h2>

        {loading && <LoadingSpinner />}

        {!loading && bookings.length === 0 && (
          <div className="text-center py-5">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "65px", color: "#e76f51" }}
            >
              travel
            </span>
            <h3>No bookings yet</h3>
            <p className="text-muted">
              Your next memorable stay is waiting for you.
            </p>
            <Link to="/" className="btn btn-dark mt-2">
              Explore Properties
            </Link>
          </div>
        )}

        {!loading &&
          bookings.map((booking) => {
            const property = booking.property;

            return (
              <div
                className="main-container"
                onClick={() => handleBookingClick(booking._id)}
                key={booking._id}
              >
                <div className="mybookings-container row">
                  <div className="image-container col-md-4">
                    <img
                      className="booking-img"
                      src={
                        property?.images?.[0]?.url ||
                        "https://placehold.co/600x400?text=HomelyHub"
                      }
                      alt={property?.propertyName || "Property"}
                    />
                  </div>

                  <div className="booking-information col-md-8">
                    <h6 className="hotel-name">
                      {property?.propertyName || "Property unavailable"}
                    </h6>

                    <div className="stay-information">
                      <span className="info">
                        <span className="material-symbols-outlined icon">
                          bedtime
                        </span>
                        {booking.numberOfnights} nights
                      </span>

                      <span className="info">
                        <span className="material-symbols-outlined icon">
                          calendar_month
                        </span>
                        {new Date(booking.fromDate).toLocaleDateString()}
                      </span>

                      <span className="material-symbols-outlined icon">
                        arrow_forward
                      </span>

                      <span className="info">
                        <span className="material-symbols-outlined icon">
                          calendar_month
                        </span>
                        {new Date(booking.toDate).toLocaleDateString()}
                      </span>
                    </div>

                    <h5 className="booking-price">
                      <span className="material-symbols-outlined">
                        payments
                      </span>
                      Total Price: ₹{booking.price}
                    </h5>

                    <div>
                      <span
                        className={`badge ${
                          booking.paid ? "bg-success" : "bg-warning text-dark"
                        }`}
                      >
                        {booking.paid ? "Paid" : "Unpaid"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
};

export default MyBookings;
