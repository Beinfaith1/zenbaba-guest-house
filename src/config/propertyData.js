/**
 * Zenbaba Guest House — Property Data & Verified Specifications
 * Version 2.1 Refinement: Less information, better information
 */

export const PROPERTY_INFO = {
  name: "Zenbaba Guest House",
  tagline: "A Serene Enclave in the Heart of Bole",
  subTagline: "Calm Comfort & Authentic Ethiopian Warmth in Addis Ababa",
  
  location: {
    street: "Cameroon Street, Bole Subcity",
    city: "Addis Ababa",
    country: "Ethiopia",
    coordinates: {
      lat: 8.9950,
      lng: 38.7880,
    },
    googleMapsUrl: "https://maps.google.com/?q=Zenbaba+Guest+House+Cameroon+Street+Bole+Addis+Ababa+Ethiopia",
  },

  contact: {
    phone: "+251 982 117 777",
    phoneClean: "+251982117777",
    whatsappClean: "251982117777",
    whatsappDisplay: "+251 982 117 777",
    email: "inquiries@zenbaba-guesthouse.et",
    receptionHours: "24 Hours / 7 Days",
  },

  rooms: [
    {
      id: "deluxe-suite",
      title: "Deluxe King Balcony Suite",
      subtitle: "Spacious private sanctuary with natural morning light & terrace",
      category: "Suite",
      capacity: "Up to 2 Guests",
      bed: "1 King Bed",
      features: [
        "Private Balcony with Courtyard View",
        "En-suite Bathroom with Hot Water",
        "High-Speed Wi-Fi & Work Desk",
        "Handcrafted Acacia Timber Accents",
        "Crisp Cotton Linens & Artisanal Throws",
        "Daily Housekeeping Service"
      ],
      image: "/images/deluxe-suite.jpg",
      highlight: "Signature Suite",
      description: "Designed for unhurried rest, featuring natural limestone textures, bespoke Ethiopian timber woodwork, and wide French doors opening onto a quiet terrace."
    },
    {
      id: "executive-room",
      title: "Executive Garden View Room",
      subtitle: "Refined minimalist space curated for business & extended stays",
      category: "Executive",
      capacity: "Up to 2 Guests",
      bed: "1 Large Double Bed",
      features: [
        "Expansive Window with Natural Light",
        "Dedicated Ergonomic Workstation",
        "High-Speed Fiber Wi-Fi",
        "En-suite Private Bath & Shower",
        "Reading Armchair & Warm Lighting",
        "Wardrobe & Luggage Storage"
      ],
      image: "/images/executive-room.jpg",
      highlight: "Business & Extended Stay",
      description: "A peaceful retreat after meetings in Addis Ababa. Generous natural light, acoustic insulation, and an ergonomic workspace provide an ideal environment for productivity."
    },
    {
      id: "courtyard-suite",
      title: "Garden Courtyard Room",
      subtitle: "Direct ground-level access to the lush shaded garden patio",
      category: "Courtyard",
      capacity: "1 to 2 Guests",
      bed: "1 Queen Bed or Twin",
      features: [
        "Direct Courtyard & Garden Access",
        "Cool Stone Flooring & Natural Airflow",
        "En-suite Shower & Vanity",
        "Quiet Interior Atmosphere",
        "Complimentary Morning Coffee",
        "Attentive Daily Housekeeping"
      ],
      image: "/images/courtyard.jpg",
      highlight: "Courtyard Ambience",
      description: "Surrounded by highland greenery and shaded patios, offering the immediate sensation of a calm oasis tucked inside urban Bole."
    }
  ],

  amenityPillars: [
    {
      category: "Sanctuary & Rest",
      icon: "ShieldCheck",
      items: [
        { title: "En-suite Bathrooms", description: "Private modern bathrooms with reliable, pressurized hot water." },
        { title: "Quiet Sound-Buffered Rooms", description: "Enclosed architecture shielded from the surrounding city bustle." },
        { title: "Natural Materials", description: "Local stone masonry, artisanal woodwork, and breathable linens." }
      ]
    },
    {
      category: "Ethiopian Hospitality",
      icon: "Coffee",
      items: [
        { title: "Morning Coffee Ceremony", description: "Freshly roasted highland coffee brewed traditionally in a clay Jebena." },
        { title: "Personalized Guest Care", description: "Warm, respectful hospitality rooted in Ethiopian tradition." },
        { title: "Local Bole Guidance", description: "Trusted recommendations for local dining and cultural landmarks." }
      ]
    },
    {
      category: "Connectivity & Work",
      icon: "Wifi",
      items: [
        { title: "High-Speed Fiber Wi-Fi", description: "Seamless wireless internet throughout all rooms and lounge areas." },
        { title: "Dedicated Workspaces", description: "Comfortable desks with ample power access for remote work." },
        { title: "Quiet Lounge Nooks", description: "Shaded seating areas suited for casual meetings and reading." }
      ]
    },
    {
      category: "Arrival & Security",
      icon: "Plane",
      items: [
        { title: "24/7 Front Desk & Security", description: "Gated premises with on-site staff available day and night." },
        { title: "Airport Transit Guidance", description: "Assistance with airport transfer coordination and taxi arrangements." },
        { title: "Luggage Storage & Flex Check-in", description: "Safe luggage keeping for early arrivals and late departures." }
      ]
    }
  ],

  // Single source of truth for distances (Location section)
  neighborhood: [
    {
      name: "Bole International Airport (ADD)",
      distance: "1.0 km",
      time: "5-7 mins drive",
      detail: "Ethiopia's primary international hub. Quick transit without highway congestion."
    },
    {
      name: "Friendship Business Center",
      distance: "700 m",
      time: "8 mins walk",
      detail: "Boutique retail, international banks, cafes, and business offices along Cameroon St."
    },
    {
      name: "Edna Mall & Medhanealem Area",
      distance: "1.1 km",
      time: "12 mins walk",
      detail: "Prominent entertainment, cinema, dining, and vibrant shopping district."
    },
    {
      name: "Dembel City Center & Africa Avenue",
      distance: "3.2 km",
      time: "10 mins drive",
      detail: "Major commercial thoroughfare connecting Bole to central ministries."
    },
    {
      name: "Meskel Square & National Museum",
      distance: "4.8 km",
      time: "15 mins drive",
      detail: "Civic center and historic museums showcasing Ethiopia's ancient heritage."
    }
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Tranquil Courtyard Architecture",
      category: "Architecture",
      image: "/images/hero.jpg",
      caption: "Natural stone masonry and highland landscaping providing an enclosed oasis"
    },
    {
      id: "gal-2",
      title: "Deluxe King Balcony Suite",
      category: "Rooms",
      image: "/images/deluxe-suite.jpg",
      caption: "Handcrafted acacia wood platform bed and private balcony terrace"
    },
    {
      id: "gal-3",
      title: "Executive Room Sunlight",
      category: "Rooms",
      image: "/images/executive-room.jpg",
      caption: "Generous window light and quiet ergonomic workstation"
    },
    {
      id: "gal-4",
      title: "Traditional Coffee Ceremony",
      category: "Experience",
      image: "/images/coffee-ritual.jpg",
      caption: "Freshly roasted highland coffee brewed in traditional clay Jebena"
    },
    {
      id: "gal-5",
      title: "Shaded Garden Patio",
      category: "Courtyard",
      image: "/images/courtyard.jpg",
      caption: "Peaceful outdoor seating surrounded by native ferns and terracotta"
    },
    {
      id: "gal-6",
      title: "Natural Stone & Timber Craft",
      category: "Architecture",
      image: "/images/architecture.jpg",
      caption: "Tactile materials, clean lines, and warm Ethiopian earth accents"
    },
    {
      id: "gal-7",
      title: "Morning Hospitality Nook",
      category: "Experience",
      image: "/images/breakfast.jpg",
      caption: "Quiet corner for morning refreshments, herbal tea, and reading"
    }
  ],

  trustPillars: [
    {
      number: "01",
      title: "Direct Host Transparency",
      text: "No hidden middleman commissions. Connect directly with our on-site team via WhatsApp or phone."
    },
    {
      number: "02",
      title: "Enclosed Sanctuary in Bole",
      text: "Positioned in Bole yet shielded behind quiet walls, offering sound-buffered rest and peaceful garden spaces."
    },
    {
      number: "03",
      title: "Authentic Ethiopian Warmth",
      text: "Hospitality rooted in our cultural tradition—respectful, attentive, and genuinely invested in your comfort."
    },
    {
      number: "04",
      title: "Round-the-Clock Peace of Mind",
      text: "Gated entry, 24-hour security personnel, and flexible front desk assistance for late-night flights and early transits."
    }
  ]
};
