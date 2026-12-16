
import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "../../css/FilterModal.css";
import "react-input-range/lib/css/index.css";
import InputRange from "react-input-range";

const FilterModal = ({
  selectedFilters,
  onApply,
  onClear,
  onClose
}) => {
  const [priceRange, setPriceRange] = useState({
    min: Number(selectedFilters.minPrice ?? 600),
    max: Number(selectedFilters.maxPrice ?? 30000)
  });

  const [propertyType, setPropertyType] = useState(
    selectedFilters.propertyType || ""
  );

  const [roomType, setRoomType] = useState(
    selectedFilters.roomType || ""
  );

  const [amenities, setAmenities] = useState(
    selectedFilters.amenities || []
  );

  useEffect(() => {
    setPriceRange({
      min: Number(selectedFilters.minPrice ?? 600),
      max: Number(selectedFilters.maxPrice ?? 30000)
    });
    setPropertyType(selectedFilters.propertyType || "");
    setRoomType(selectedFilters.roomType || "");
    setAmenities(selectedFilters.amenities || []);
  }, [selectedFilters]);

  const propertyTypeOptions = [
    { value: "House", label: "House", icon: "home" },
    { value: "Flat", label: "Flat", icon: "apartment" },
    { value: "Guest House", label: "Guest House", icon: "hotel" },
    { value: "Hotel", label: "Hotel", icon: "meeting_room" }
  ];

  const roomTypeOptions = [
    { value: "Entire Home", label: "Entire Home", icon: "hotel" },
    { value: "Room", label: "Room", icon: "meeting_room" },
    { value: "Anytype", label: "Any Type", icon: "apartment" }
  ];

  const amenitiesOptions = [
    { value: "Wifi", label: "Wi-Fi", icon: "wifi" },
    { value: "Kitchen", label: "Kitchen", icon: "kitchen" },
    { value: "Ac", label: "AC", icon: "ac_unit" },
    {
      value: "Washing Machine",
      label: "Washing Machine",
      icon: "local_laundry_service"
    },
    { value: "Tv", label: "TV", icon: "tv" },
    { value: "Pool", label: "Pool", icon: "pool" },
    { value: "Free Parking", label: "Free Parking", icon: "local_parking" }
  ];

  const handlePriceRangeChange = (value) => {
    setPriceRange(value);
  };

  const handleMinInputChange = (e) => {
    const value = e.target.value;
    setPriceRange(prev => ({
      ...prev,
      min: value === "" ? 600 : Number(value)
    }));
  };

  const handleMaxInputChange = (e) => {
    const value = e.target.value;
    setPriceRange(prev => ({
      ...prev,
      max: value === "" ? 30000 : Number(value)
    }));
  };

  const handleAmenityChange = (amenity) => {
    setAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(item => item !== amenity)
        : [...prev, amenity]
    );
  };

  const togglePropertyType = (type) => {
    setPropertyType(prev => prev === type ? "" : type);
  };

  const toggleRoomType = (type) => {
    setRoomType(prev => prev === type ? "" : type);
  };

  const applyFilters = () => {
    if (
      priceRange.min < 0 ||
      priceRange.max < priceRange.min
    ) {
      alert("Please enter a valid price range.");
      return;
    }

    onApply({
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      propertyType,
      roomType: roomType === "Anytype" ? "" : roomType,
      amenities
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h4>
          Filters <hr />
        </h4>

        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close filters"
        >
          <span>&times;</span>
        </button>

        <div className="modal-filters-container">

          <div className="filter-section">
            <label>Price Range (₹):</label>

            <InputRange
              minValue={600}
              maxValue={30000}
              value={priceRange}
              onChange={handlePriceRangeChange}
            />

            <div className="range-inputs">
              <input
                type="number"
                min="600"
                max="30000"
                value={priceRange.min}
                onChange={handleMinInputChange}
              />

              <span>-</span>

              <input
                type="number"
                min="600"
                max="30000"
                value={priceRange.max}
                onChange={handleMaxInputChange}
              />
            </div>
          </div>

          <div className="filter-section">
            <label>Property Type:</label>

            <div className="icon-box">
              {propertyTypeOptions.map(option => (
                <div
                  key={option.value}
                  className={`selectable-box ${
                    propertyType === option.value ? "selected" : ""
                  }`}
                  onClick={() => togglePropertyType(option.value)}
                >
                  <span className="material-icons">{option.icon}</span>
                  <span>{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <label>Room Type:</label>

            <div className="icon-box">
              {roomTypeOptions.map(option => (
                <div
                  key={option.value}
                  className={`selectable-box ${
                    roomType === option.value ? "selected" : ""
                  }`}
                  onClick={() => toggleRoomType(option.value)}
                >
                  <span className="material-icons">{option.icon}</span>
                  <span>{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <label>Amenities:</label>

            <div className="amenities-checkboxes">
              {amenitiesOptions.map(option => (
                <div key={option.value} className="amenity-checkbox">
                  <input
                    type="checkbox"
                    checked={amenities.includes(option.value)}
                    onChange={() => handleAmenityChange(option.value)}
                  />

                  <span className="material-icons amenitieslabel">
                    {option.icon}
                  </span>

                  <span>{option.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="filter-buttons">
            <button className="clear-button" onClick={onClear}>
              Clear
            </button>

            <button onClick={applyFilters}>
              Apply Filters
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

FilterModal.propTypes = {
  selectedFilters: PropTypes.object.isRequired,
  onApply: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default FilterModal;
