
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Property } from "../src/Models/PropertyModel.js";

dotenv.config();

// Creates a gallery of five images for each property.
const gallery = (urls) => urls.map(url => ({ url }));

const properties = [
  // 1. Luxury Garden Villa
  {
    propertyName: "Luxury Garden Villa",
    description: "A spacious villa with a beautiful garden, elegant interiors and plenty of room for a relaxing family getaway.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
    price: 4500,
    address: { area: "Sector 62", city: "noida", state: "Uttar Pradesh", pincode: 201309 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" },
      { name: "Kitchen", icon: "kitchen" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
    ])
  },

  // 2. Modern City Apartment
  {
    propertyName: "Modern City Apartment",
    description: "A comfortable contemporary apartment featuring stylish furniture, a bright living room and convenient city access.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 4,
    price: 2800,
    address: { area: "Indirapuram", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201014 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Tv", icon: "tv" },
      { name: "Ac", icon: "ac_unit" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900"
    ])
  },

  // 3. Cozy Weekend Guest House
  {
    propertyName: "Cozy Weekend Guest House",
    description: "A peaceful guest house with warm interiors and comfortable private rooms, ideal for short stays and weekend trips.",
    propertyType: "Guest House",
    roomType: "Room",
    maximumGuest: 3,
    price: 1800,
    address: { area: "Raj Nagar", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201002 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900"
    ])
  },

  // 4. Skyline Heights Apartment
  {
    propertyName: "Skyline Heights Apartment",
    description: "A stylish high-rise apartment with beautiful city views, comfortable bedrooms and a fully equipped kitchen.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 4,
    price: 3200,
    address: { area: "Sector 50", city: "noida", state: "Uttar Pradesh", pincode: 201301 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Tv", icon: "tv" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900"
    ])
  },

  // 5. The Palm Retreat
  {
    propertyName: "The Palm Retreat",
    description: "A peaceful independent house surrounded by greenery, ideal for families looking for a relaxing getaway.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 7,
    price: 5500,
    address: { area: "Crossings Republik", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201016 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
    ])
  },

  // 6. Urban Nest Studio
  {
    propertyName: "Urban Nest Studio",
    description: "A compact and modern studio stay with elegant interiors, perfect for solo travellers and couples.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 2,
    price: 1900,
    address: { area: "Vaishali", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201010 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Tv", icon: "tv" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900"
    ])
  },

  // 7. Maple Leaf Guest House
  {
    propertyName: "Maple Leaf Guest House",
    description: "A welcoming guest house with cosy rooms and convenient access to nearby shopping and restaurants.",
    propertyType: "Guest House",
    roomType: "Room",
    maximumGuest: 3,
    price: 1600,
    address: { area: "Vaibhav Khand", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201014 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900"
    ])
  },

  // 8. Royal Orchid Boutique Hotel
  {
    propertyName: "Royal Orchid Boutique Hotel",
    description: "A boutique hotel featuring sophisticated rooms, comfortable furnishings and a relaxing atmosphere.",
    propertyType: "Hotel",
    roomType: "Room",
    maximumGuest: 2,
    price: 3800,
    address: { area: "Sector 18", city: "noida", state: "Uttar Pradesh", pincode: 201301 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Tv", icon: "tv" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900"
    ])
  },

  // 9. Terrace View Residence
  {
    propertyName: "Terrace View Residence",
    description: "A spacious family apartment with a lovely terrace, modern furnishings and a comfortable living area.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 5,
    price: 3500,
    address: { area: "Sector 137", city: "noida", state: "Uttar Pradesh", pincode: 201305 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900"
    ])
  },

  // 10. The Cozy Corner Stay
  {
    propertyName: "The Cozy Corner Stay",
    description: "A warm and comfortable private room with tasteful decor, suitable for short business and leisure trips.",
    propertyType: "Guest House",
    roomType: "Room",
    maximumGuest: 2,
    price: 1400,
    address: { area: "Raj Nagar Extension", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201017 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900"
    ])
  },

  // 11. Lakeview Luxury Villa
  {
    propertyName: "Lakeview Luxury Villa",
    description: "An elegant holiday villa with spacious interiors, beautiful outdoor spaces and room for the whole family.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 8,
    price: 7200,
    address: { area: "Sector 150", city: "noida", state: "Uttar Pradesh", pincode: 201310 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
    ])
  },

  // 12. Metro Comfort Suites
  {
    propertyName: "Metro Comfort Suites",
    description: "A convenient and modern hotel room for travellers who want comfort and easy city connectivity.",
    propertyType: "Hotel",
    roomType: "Room",
    maximumGuest: 3,
    price: 2600,
    address: { area: "Sector 15", city: "noida", state: "Uttar Pradesh", pincode: 201301 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Tv", icon: "tv" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900"
    ])
  },

  // 13. Sunrise Family Home
  {
    propertyName: "Sunrise Family Home",
    description: "A bright independent home with a functional kitchen and welcoming living spaces for family holidays.",
    propertyType: "House",
    roomType: "Entire Home",
    maximumGuest: 6,
    price: 4200,
    address: { area: "Siddharth Vihar", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201009 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
    ])
  },

  // 14. Minimalist Living Studio
  {
    propertyName: "Minimalist Living Studio",
    description: "A thoughtfully designed minimalist apartment with a calm atmosphere and all essential comforts.",
    propertyType: "Flat",
    roomType: "Entire Home",
    maximumGuest: 2,
    price: 2100,
    address: { area: "Sector 76", city: "noida", state: "Uttar Pradesh", pincode: 201304 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Kitchen", icon: "kitchen" },
      { name: "Ac", icon: "ac_unit" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
    ])
  },

  // 15. Heritage Comfort Inn
  {
    propertyName: "Heritage Comfort Inn",
    description: "A comfortable hotel stay with classic interiors, convenient amenities and a friendly atmosphere.",
    propertyType: "Hotel",
    roomType: "Room",
    maximumGuest: 4,
    price: 2900,
    address: { area: "Sector 12", city: "ghaziabad", state: "Uttar Pradesh", pincode: 201001 },
    amenities: [
      { name: "Wifi", icon: "wifi" },
      { name: "Ac", icon: "ac_unit" },
      { name: "Tv", icon: "tv" },
      { name: "Free Parking", icon: "local_parking" }
    ],
    images: gallery([
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900"
    ])
  }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB.");

  // Find existing properties by name.
  const existing = await Property.find(
    { propertyName: { $in: properties.map(p => p.propertyName) } },
    { propertyName: 1 }
  );

  const existingNames = new Set(
    existing.map(property => property.propertyName)
  );

  const newProperties = properties.filter(
    property => !existingNames.has(property.propertyName)
  );

  if (newProperties.length > 0) {
    const inserted = await Property.insertMany(newProperties);
    console.log(`Inserted ${inserted.length} new properties.`);
  } else {
    console.log("All 15 property names already exist. No new records inserted.");
  }

  // Update images of the original three demo properties.
  const firstThree = properties.slice(0, 3);

  for (const property of firstThree) {
    const result = await Property.updateOne(
      { propertyName: property.propertyName },
      { $set: { images: property.images } }
    );

    console.log(
      `${property.propertyName}: ${result.matchedCount} matched, ${result.modifiedCount} updated`
    );
  }

  const total = await Property.countDocuments();
  console.log(`Total properties in database: ${total}`);

} catch (error) {
  console.error("Seeding failed:", error.message);
} finally {
  await mongoose.disconnect();
}
