import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProgressSteps from "../ProgressSteps";
import MyAccomodation from "./MyAccomodation";
import { getAllAccomodation } from "../../store/Accomodation/Accomodation-action";
import ".././../css/Accomodation.css";

const Accomodation = () => {
  const dispatch = useDispatch();
  const { accomodation, loading, errors } = useSelector(
    (state) => state.accomodation
  );

  useEffect(() => {
    dispatch(getAllAccomodation());
  }, [dispatch]);

  return (
    <div className="accom-container">
      <ProgressSteps />

      <Link to="/accomodationform">
        <button className="add-new-place" type="button">
          Add New Place
        </button>
      </Link>

      {loading && <p>Loading your accommodations...</p>}

      {errors && <p role="alert">{errors}</p>}

      {!loading && !errors && accomodation.length === 0 && (
        <p>You haven't listed any accommodations yet.</p>
      )}

      {!loading && accomodation.length > 0 && (
        <MyAccomodation accomodation={accomodation} />
      )}
    </div>
  );
};

export default Accomodation;
