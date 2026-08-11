import { PrismaClient, Role, RestaurantStatus, ReviewStatus } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting FoodFinder Database Seeder...");

  // Clean up existing records
  await prisma.favorite.deleteMany();
  await prisma.review.deleteMany();
  await prisma.food.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Users
  const hashedPassword = await bcrypt.hash("password123", 10);

  const adminUser = await prisma.user.create({
    data: {
      name: "Admin System",
      email: "admin@foodfinder.com",
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  const ownerUser = await prisma.user.create({
    data: {
      name: "Restaurant Owner",
      email: "owner@foodfinder.com",
      password: hashedPassword,
      role: Role.OWNER,
    },
  });

  const normalUser = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "john@example.com",
      password: hashedPassword,
      role: Role.USER,
    },
  });

  console.log(`✅ Users created: Admin (${adminUser.email}), Owner (${ownerUser.email}), User (${normalUser.email})`);

  // 2. Create Categories (All 6 Standard Cuisines)
  const italianCategory = await prisma.category.create({
    data: {
      name: "Italian & Pizza",
      description: "Authentic wood-fired pizzas, handmade pasta, and sauce.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    },
  });

  const burgerCategory = await prisma.category.create({
    data: {
      name: "Burgers & Fast Food",
      description: "Juicy smashed patties, crispy tenders, and loaded fries.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    },
  });

  const japaneseCategory = await prisma.category.create({
    data: {
      name: "Japanese & Sushi",
      description: "Rich ramen broths, fresh sushi rolls, and teriyaki.",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    },
  });

  const indianCategory = await prisma.category.create({
    data: {
      name: "Indian & Curry",
      description: "Rich butter chicken, spicy tikka masala, garlic naan, and biryani.",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
    },
  });

  const mexicanCategory = await prisma.category.create({
    data: {
      name: "Mexican & Tacos",
      description: "Street-style birria tacos, loaded cheesy nachos, and guacamole.",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    },
  });

  const dessertCategory = await prisma.category.create({
    data: {
      name: "Desserts & Bakery",
      description: "Artisanal gelato, dark chocolate cakes, glazed donuts, and pastries.",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
    },
  });

  console.log("✅ All 6 Categories created successfully");

  // 3. Create Restaurants
  const restaurant1 = await prisma.restaurant.create({
    data: {
      name: "La Bella Italia Pizzeria",
      description: "Authentic Neapolitan wood-fired pizza made with imported Italian mozzarella.",
      address: "142 Grand Avenue, Downtown",
      phone: "+1 (555) 234-5678",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      totalReviews: 1,
      priceRange: "$$",
      status: RestaurantStatus.APPROVED,
      categoryId: italianCategory.id,
      ownerId: ownerUser.id,
    },
  });

  const restaurant2 = await prisma.restaurant.create({
    data: {
      name: "The Smash Burger Co.",
      description: "Hand-crafted double smash burgers served with house special secret sauce.",
      address: "88 Market Street, Uptown",
      phone: "+1 (555) 876-5432",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      totalReviews: 1,
      priceRange: "$",
      status: RestaurantStatus.APPROVED,
      categoryId: burgerCategory.id,
      ownerId: ownerUser.id,
    },
  });

  const restaurant3 = await prisma.restaurant.create({
    data: {
      name: "Sakura Ramen & Sushi Bar",
      description: "Rich 16-hour tonkotsu broth ramen, fresh nigiri, and signature sushi rolls.",
      address: "205 East Bayfront Blvd",
      phone: "+1 (555) 345-6789",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      totalReviews: 1,
      priceRange: "$$$",
      status: RestaurantStatus.APPROVED,
      categoryId: japaneseCategory.id,
      ownerId: ownerUser.id,
    },
  });

  const restaurant4 = await prisma.restaurant.create({
    data: {
      name: "Royal Spice Indian Bistro",
      description: "Authentic North Indian tandoori specialties, fragrant biryani, and curries.",
      address: "54 Culinary Lane, West End",
      phone: "+1 (555) 901-2345",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      totalReviews: 1,
      priceRange: "$$",
      status: RestaurantStatus.APPROVED,
      categoryId: indianCategory.id,
      ownerId: ownerUser.id,
    },
  });

  console.log("✅ Restaurants created for all categories");

  // 4. Create Foods
  await prisma.food.createMany({
    data: [
      {
        name: "Truffle Mushroom Pizza",
        description: "Creamy black truffle sauce, wild mushrooms, fresh mozzarella, and thyme.",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
        restaurantId: restaurant1.id,
      },
      {
        name: "Double Bacon Smash Burger",
        description: "Two crispy smash patties, smoked bacon, cheddar cheese, and pickles.",
        price: 14.50,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        restaurantId: restaurant2.id,
      },
      {
        name: "Spicy Tonkotsu Black Ramen",
        description: "Rich pork bone broth, black garlic oil, tender chashu, and soft-boiled egg.",
        price: 16.95,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        restaurantId: restaurant3.id,
      },
      {
        name: "Chicken Butter Masala",
        description: "Tender grilled chicken tikka in a creamy tomato butter gravy with garlic naan.",
        price: 17.25,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
        restaurantId: restaurant4.id,
      },
    ],
  });

  console.log("✅ Foods created");

  // 5. Create Reviews
  await prisma.review.create({
    data: {
      userId: normalUser.id,
      restaurantId: restaurant1.id,
      rating: 5,
      comment: "Best wood-fired pizza in town! The crust is light, crispy, and super flavorful.",
      status: ReviewStatus.APPROVED,
    },
  });

  console.log("✅ Reviews created");

  console.log("🚀 FoodFinder Database Seeder completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seeder Error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
