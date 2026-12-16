
import { Property } from "../Models/PropertyModel.js";
import { APIFeatures } from "../utils/APIFeatures.js";
import a2a from "../utils/ImagekitIO.js";

const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        status: "fail",
        message: "Property not found"
      });
    }

    res.status(200).json({
      status: "success",
      data: property
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message
    });
  }
};

const createProperty = async (req, res) => {
  try {
    const {
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      checkInTime,
      checkOutTime,
      maximumGuest,
      price,
      images
    } = req.body;

    const uploadedImages = [];

    for (const image of images) {
      const uploaded = await a2a.upload({
        file: image.url,
        fileName: `property_${Date.now()}.jpg`,
        folder: "property_images"
      });

      uploadedImages.push({
        url: uploaded.url,
        public_id: uploaded.fileId
      });
    }

    const property = await Property.create({
      propertyName,
      description,
      propertyType,
      roomType,
      extraInfo,
      address,
      amenities,
      chekInTime: checkInTime,
      chekOutTime: checkOutTime,
      maximumGuest,
      price,
      images: uploadedImages,
      userId: req.user.id
    });

    res.status(201).json({
      status: "success",
      data: { data: property }
    });

  } catch (error) {
    console.error("Error creating property:", error);

    res.status(500).json({
      message: error.message || "Internal server error",
      error: error.message || "Internal server error"
    });
  }
};

const getProperties = async (req, res) => {
  try {
    // Apply filters and search first.
    const features = new APIFeatures(Property.find(), req.query)
      .filter()
      .search();

    // Count only properties matching the filters.
    const filterQuery = features.query.getFilter();

    const [filteredCount, totalDatabaseCount] = await Promise.all([
      Property.countDocuments(filterQuery),
      Property.countDocuments()
    ]);

    // Apply pagination after calculating the filtered count.
    features.paginate();

    const properties = await features.query;

    res.status(200).json({
      status: "success",
      no_of_responses: properties.length,
      all_properties: filteredCount,
      total_database_properties: totalDatabaseCount,
      current_page: Math.max(Number(req.query.page) || 1, 1),
      total_pages: Math.ceil(
        filteredCount / (Number(req.query.limit) || 12)
      ),
      data: properties
    });

  } catch (error) {
    console.error("Error fetching properties:", error);

    res.status(500).json({
      status: "fail",
      message: "Unable to fetch properties",
      error: error.message
    });
  }
};

const getUsersProperties = async (req, res) => {
  try {
    const userId = req.user._id;
    const properties = await Property.find({ userId });

    res.status(200).json({
      status: "success",
      data: properties
    });

  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message
    });
  }
};

export {
  getProperty,
  createProperty,
  getProperties,
  getUsersProperties
};
