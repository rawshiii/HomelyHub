
import React, { useState } from "react";
import { DatePicker, Space } from "antd";
import "react-datepicker/dist/react-datepicker.css";
import "../../css/Home.css";
import { useDispatch } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";


const Search = () => {
  const { RangePicker } = DatePicker;
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState({
    city: "",
    guests: "",
    dateIn: "",
    dateOut: ""
  });

  const [value, setValue] = useState([]);

  const updateKeyword = (field, newValue) => {
    setKeyword(prev => ({
      ...prev,
      [field]: newValue
    }));
  };

  const returnDates = (dates, dateStrings) => {
    setValue(dates || []);

    updateKeyword("dateIn", dateStrings?.[0] || "");
    updateKeyword("dateOut", dateStrings?.[1] || "");
  };

  const searchHandler = (e) => {
    e.preventDefault();

    dispatch(
      propertyAction.updateSearchParams({
        ...keyword,
        page: 1
      })
    );
  };

  return (
    <form className="searchbar" onSubmit={searchHandler}>
      <input
        className="search"
        id="search_destination"
        placeholder="Search destination"
        type="text"
        value={keyword.city}
        onChange={e => updateKeyword("city", e.target.value)}
      />

      <Space direction="vertical" size={12} className="search">
        <RangePicker
          value={value}
          format="DD-MM-YYYY"
          picker="date"
          className="date_picker"
          disabledDate={current =>
            current && current.isBefore(Date.now(), "day")
          }
          onChange={returnDates}
        />
      </Space>

      <input
        className="search"
        id="addguest"
        placeholder="Add Guests"
        type="number"
        min="1"
        value={keyword.guests}
        onChange={e => updateKeyword("guests", e.target.value)}
      />

      <button type="submit" className="searchicon" aria-label="Search">
        <span className="material-symbols-outlined">search</span>
      </button>
    </form>
  );
};

export default Search;
