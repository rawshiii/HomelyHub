
import React, { useState } from "react";
import FilterModal from "./FilterModal";
import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";


const Filter = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch();
  const searchParams = useSelector(
    state => state.properties.searchParams
  );

  const selectedFilters = {
    minPrice: searchParams.minPrice ?? 600,
    maxPrice: searchParams.maxPrice ?? 30000,
    propertyType: searchParams.propertyType ?? "",
    roomType: searchParams.roomType ?? "",
    amenities: searchParams.amenities ?? []
  };

  const handleApplyFilters = (filters) => {
    dispatch(
      propertyAction.updateSearchParams({
        ...filters,
        page: 1
      })
    );

    setIsModalOpen(false);
  };

  const handleClearFilters = () => {
    dispatch(
      propertyAction.updateSearchParams({
        minPrice: "",
        maxPrice: "",
        propertyType: "",
        roomType: "",
        amenities: [],
        page: 1
      })
    );

   
    setIsModalOpen(false);
  };

  return (
    <>
      <span
        className="material-symbols-outlined filter"
        onClick={() => setIsModalOpen(true)}
        role="button"
        aria-label="Open filters"
      >
        tune
      </span>

      {isModalOpen && (
        <FilterModal
          selectedFilters={selectedFilters}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default Filter;
