import { db, queryClient } from "./index.js";
import { categories } from "./schema.js";

const categorySeed = [
  {
    name: "Fashion Designers",
    slug: "fashion-designers",
    description: "Custom clothing, traditional wear, and fashion design.",
  },
  {
    name: "Cake Makers",
    slug: "cake-makers",
    description: "Custom cakes and dessert services for every occasion.",
  },
  {
    name: "Caterers",
    slug: "caterers",
    description: "Food and catering services for events and gatherings.",
  },
  {
    name: "Makeup Artists",
    slug: "makeup-artists",
    description: "Bridal, event, and professional makeup services.",
  },
  {
    name: "Photographers",
    slug: "photographers",
    description: "Portrait, event, product, and lifestyle photography.",
  },
  {
    name: "Event Decorators",
    slug: "event-decorators",
    description: "Event styling, decoration, and venue transformation.",
  },
  {
    name: "Tailors",
    slug: "tailors",
    description: "Clothing alterations, repairs, and bespoke tailoring.",
  },
  {
    name: "Furniture Makers",
    slug: "furniture-makers",
    description: "Custom furniture design and production.",
  },
  {
    name: "Carpenters",
    slug: "carpenters",
    description: "Woodwork, fittings, and carpentry services.",
  },
  {
    name: "Electricians",
    slug: "electricians",
    description: "Electrical installation, repairs, and maintenance.",
  },
  {
    name: "Plumbers",
    slug: "plumbers",
    description: "Plumbing installation, repairs, and maintenance.",
  },
  {
    name: "Barbers",
    slug: "barbers",
    description: "Haircuts, grooming, and barbering services.",
  },
  {
    name: "Hair Stylists",
    slug: "hair-stylists",
    description: "Hair styling, braiding, treatment, and wig services.",
  },
  {
    name: "Videographers",
    slug: "videographers",
    description: "Event, commercial, and social-media video production.",
  },
  {
    name: "Cleaning Services",
    slug: "cleaning-services",
    description: "Residential, office, and post-event cleaning services.",
  },
];

async function seedCategories() {
  await db
    .insert(categories)
    .values(categorySeed)
    .onConflictDoNothing({ target: categories.slug });

  console.log(`Seeded ${categorySeed.length} categories.`);
}

seedCategories()
  .catch((error: unknown) => {
    console.error("Could not seed categories.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await queryClient.end();
  });
