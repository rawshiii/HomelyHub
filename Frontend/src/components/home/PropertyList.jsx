
import React, { useEffect, useRef } from "react";
import "../../css/Home.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import gsap from "gsap";

const Card = ({ image, name, address, price, id }) => {
  return (
    <figure className="property">
      <Link to={`/propertylist/${id}`}>
        <img src={image} alt={name} />
      </Link>

      <h4>{name}</h4>

      <figcaption>
        <main className="propertydetails">
          <h5>{name}</h5>

          <h6>
            <span className="material-symbols-outlined houseicon">
              home_pin
            </span>
            {address}
          </h6>

          <p>
            <span className="price">₹{price}</span>
            per night
          </p>
        </main>
      </figcaption>
    </figure>
  );
};

const PropertyList = () => {
  const dispatch = useDispatch();

  const {
    properties,
    totalProperties,
    loading,
    error,
    searchParams
  } = useSelector(state => state.properties);

  const propertyListRef = useRef(null);

  const currentPage = Number(searchParams.page) || 1;
  const limit = Number(searchParams.limit) || 12;

  const totalPages = Math.ceil(totalProperties / limit);

  // Fetch properties whenever search/filter/page parameters change.
  useEffect(() => {
    dispatch(getAllProperties());
  }, [dispatch, searchParams]);

  // Animate property cards.
  useEffect(() => {
    if (propertyListRef.current) {
      gsap.fromTo(
        propertyListRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    }
  }, [properties]);

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;

    dispatch(
      propertyAction.updateSearchParams({ page })
    );
  };

  return (
    <>
      {loading && (
        <p className="not_found">Loading properties...</p>
      )}

      {!loading && error && (
        <p className="not_found">{error}</p>
      )}

      {!loading && !error && properties.length === 0 && (
        <p className="not_found">
          No properties found. Try changing your search or filters.
        </p>
      )}

      {!loading && properties.length > 0 && (
        <div className="propertylist" ref={propertyListRef}>
          {properties.map(property => (
            <Card
              key={property._id}
              id={property._id}
              image={property.images?.[0]?.url}
              name={property.propertyName}
              address={`${property.address?.area || ""}, ${property.address?.city || ""}, ${property.address?.state || ""}`}
              price={property.price}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="previous_btn"
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage <= 1 || loading}
          >
            <span className="material-symbols-outlined">
              arrow_back_ios_new
            </span>
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            className="next_btn"
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage >= totalPages || loading}
          >
            <span className="material-symbols-outlined">
              arrow_forward_ios
            </span>
          </button>
        </div>
      )}
    </>
  );
};

export default PropertyList;
