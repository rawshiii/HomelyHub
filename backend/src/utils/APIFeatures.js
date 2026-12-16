
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const {
      minPrice,
      maxPrice,
      propertyType,
      roomType,
      amenities
    } = this.queryString;

    const filters = {};

    // Price range
    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};

      if (minPrice !== undefined && minPrice !== "") {
        filters.price.$gte = Number(minPrice);
      }

      if (maxPrice !== undefined && maxPrice !== "") {
        filters.price.$lte = Number(maxPrice);
      }

      if (Object.keys(filters.price).length === 0) {
        delete filters.price;
      }
    }

    // Property type
    if (propertyType) {
      const types = propertyType.split(",").map(type => type.trim());
      filters.propertyType = { $in: types };
    }

    // Room type
    if (roomType && roomType !== "Anytype") {
      filters.roomType = roomType;
    }

    // Amenities: property must contain all selected amenities
    if (amenities) {
      const selectedAmenities = Array.isArray(amenities)
        ? amenities
        : amenities.split(",").filter(Boolean);

      if (selectedAmenities.length > 0) {
        filters["amenities.name"] = { $all: selectedAmenities };
      }
    }

    this.query = this.query.find(filters);
    return this;
  }

  search() {
    const { city, guests, dateIn, dateOut } = this.queryString;
    const filters = {};

    // Search city, area or state
    if (city && city.trim()) {
      const searchTerm = city.trim();

      const normalizedCity = searchTerm.replace(/\s+/g, "");

      filters.$or = [
        {
          "address.city": {
            $regex: normalizedCity,
            $options: "i"
          }
        },
        {
          "address.area": {
            $regex: searchTerm,
            $options: "i"
          }
        },
        {
          "address.state": {
            $regex: searchTerm,
            $options: "i"
          }
        }
      ];
    }

    // Guest capacity
    if (guests !== undefined && Number(guests) > 0) {
      filters.maximumGuest = { $gte: Number(guests) };
    }

    // Date availability
    if (dateIn && dateOut) {
      filters.currentBookings = {
        $not: {
          $elemMatch: {
            fromDate: { $lt: dateOut },
            toDate: { $gt: dateIn }
          }
        }
      };
    }

    this.query = this.query.find(filters);
    return this;
  }

  paginate() {
    const page = Math.max(Number(this.queryString.page) || 1, 1);
    const limit = Math.min(
      Math.max(Number(this.queryString.limit) || 12, 1),
      100
    );

    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

export { APIFeatures };
