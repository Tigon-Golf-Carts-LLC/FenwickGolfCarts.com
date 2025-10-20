// Fenwick Golf Carts Brand Configuration
// This file contains all brand-specific information for easy updates

export const BRAND_CONFIG = {
  // Company Information
  name: "Fenwick Golf Carts",
  alternateName: "FGC",
  slogan: "Professional golf cart services delivered to your town",
  
  // Location Information
  primaryLocation: {
    streetAddress: "Coastal Highway",
    city: "Fenwick Island",
    county: "Sussex County",
    state: "Delaware",
    stateAbbr: "DE",
    zipCode: "19944",
    coordinates: {
      lat: 38.4604,
      lng: -75.0535
    }
  },
  
  // Service Area
  serviceArea: {
    primary: "Sussex County, DE",
    counties: ["Sussex County"],
    state: "Delaware"
  },
  
  // Contact Information
  contact: {
    phone: "1-844-844-6638",
    email: "info@fenwickgolfcarts.com",
    website: "https://fenwickgolfcarts.com",
    websiteDomain: "fenwickgolfcarts.com"
  },
  
  // Business Information
  business: {
    foundingDate: "2008",
    numberOfEmployees: "15-25",
    type: "Golf Cart Dealership"
  },
  
  // Hours of Operation
  hours: {
    weekday: "Mo-Fr 09:00-18:00",
    saturday: "Sa 09:00-17:00",
    sunday: "Su 12:00-17:00"
  },
  
  // Brands Carried
  brands: ["DENAGO", "EVOLUTION"],
  
  // Social Media
  social: {
    facebook: "https://www.facebook.com/fenwickgolfcarts",
    instagram: "https://www.instagram.com/fenwickgolfcarts",
    twitter: "https://twitter.com/fenwickgolfcarts"
  },
  
  // Logo and Images
  assets: {
    logo: "/attached_assets/DEWEY GOLF CARTS_1759158944726.png", // Will be updated with Fenwick logo
    ogImage: "/attached_assets/DEWEY GOLF CARTS_1759158944726.png" // Will be updated with Fenwick image
  },
  
  // SEO Default Description
  seo: {
    defaultDescription: "Discover premium electric golf carts from Delaware's premier dealership with expert sales, service, and rentals statewide. Call 1-844-844-6638.",
    defaultKeywords: "golf carts Delaware, electric golf carts, DENAGO golf carts, EVOLUTION golf carts, golf cart sales, golf cart service, golf cart rentals, Fenwick Island golf carts, Sussex County golf carts"
  }
};

// Helper function to get full address
export function getFullAddress() {
  const { primaryLocation } = BRAND_CONFIG;
  return `${primaryLocation.streetAddress}, ${primaryLocation.city}, ${primaryLocation.stateAbbr} ${primaryLocation.zipCode}`;
}

// Helper function to get service area description
export function getServiceAreaDescription() {
  return `Serving ${BRAND_CONFIG.serviceArea.primary} and surrounding areas`;
}

// Helper function to get coordinates
export function getCoordinates() {
  return BRAND_CONFIG.primaryLocation.coordinates;
}
