
import React, { useEffect } from "react";
import "../../css/BookingDetails.css";
import PropertyImg from "../propertyListing/PropertyImg";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchBookingDetails } from "../../store/Booking/booking-action";
import LoadingSpinner from "../LoadingSpinner";

const BookingDetails = () => {
  const dispatch = useDispatch();
  const { bookingId } = useParams();

  const { bookingDetails, loading, error } = useSelector(
    (state) => state.booking
  );

  useEffect(() => {
    dispatch(fetchBookingDetails(bookingId));
  }, [dispatch, bookingId]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !bookingDetails?._id || !bookingDetails?.property) {
    return (
      <div className="text-center py-5">
        <h3>Booking details unavailable</h3>
        <p className="text-muted">
          We couldn't load this booking.
        </p>
        <Link to="/user/mybookings" className="btn btn-dark">
          Back to My Bookings
        </Link>
      </div>
    );
  }

  const property = bookingDetails.property;

  return (
    <div className="details-container">
      <Link
        to="/user/mybookings"
        className="text-decoration-none text-muted"
      >
        ← Back to My Bookings
      </Link>

      <h2 className="details-header mt-3">
        {property.propertyName}
      </h2>

      <h6 className="details-location">
        <span className="material-symbols-outlined">location_on</span>
        {property.address?.area}, {property.address?.city},{" "}
        {property.address?.state} - {property.address?.pincode}
      </h6>

      <div className="details-information-container">
        <div className="details-information">
          <h5>Booking Information</h5>

          <section className="booking-stay-information">
            <span className="details">
              <span className="material-symbols-outlined stay-icon">
                bedtime
              </span>
              {bookingDetails.numberOfnights} nights
            </span>

            <span className="details">
              <span className="material-symbols-outlined stay-icon">
                calendar_month
              </span>
              {new Date(bookingDetails.fromDate).toLocaleDateString()}
            </span>

            <span className="material-symbols-outlined stay-icon">
              arrow_forward
            </span>

            <span className="details">
              <span className="material-symbols-outlined stay-icon">
                calendar_month
              </span>
              {new Date(bookingDetails.toDate).toLocaleDateString()}
            </span>

            <span className="details">
              <span className="material-symbols-outlined stay-icon">
                group
              </span>
              {bookingDetails.guests} guests
            </span>
          </section>

          <span
            className={`badge ${
              bookingDetails.paid
                ? "bg-success"
                : "bg-warning text-dark"
            }`}
          >
            {bookingDetails.paid ? "Paid" : "Unpaid"}
          </span>
        </div>

        <div className="details-total-price">
          <p className="price-header">Total Price</p>
          <span className="price-in-number">
            ₹ {bookingDetails.price}
          </span>
        </div>
      </div>

      {property.images?.length > 0 && (
        <PropertyImg images={property.images} />
      )}
    </div>
  );
};

export default BookingDetails;
