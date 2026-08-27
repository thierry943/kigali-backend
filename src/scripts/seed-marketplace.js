import sequelize from "../config/db.js";
import "../database/index.js";
import bcrypt from "bcrypt";

const hashPassword = async (password) => bcrypt.hash(password, 10);

const seedMarketplace = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected. Seeding marketplace data...");

    await sequelize.sync({ logging: false });

    const { User, Category, ProviderProfile, Service, Availability, Portfolio } = sequelize.models;

    const admin = await User.create({
      fullName: "Admin User",
      email: "admin@kigalimarket.rw",
      password: await hashPassword("admin123"),
      role: "admin",
    });

    const categories = [
      { name: "Plumbing", description: "Pipe repair, installation, maintenance", icon: "🔧" },
      { name: "Electrical", description: "Wiring, lighting, electrical repairs", icon: "⚡" },
      { name: "Tailoring & Fashion", description: "Clothing alterations, custom outfits", icon: "🧵" },
      { name: "Beauty & Hair", description: "Hair styling, makeup, braiding", icon: "💇" },
      { name: "Cleaning", description: "Home and office cleaning services", icon: "🧹" },
      { name: "Carpentry", description: "Furniture making and repair", icon: "🪚" },
      { name: "Automotive", description: "Car repair and maintenance", icon: "🚗" },
      { name: "Tutoring", description: "Academic tutoring and lessons", icon: "📚" },
      { name: "Photography", description: "Event and portrait photography", icon: "📷" },
      { name: "Catering", description: "Event catering and meal prep", icon: "🍽️" },
    ];

    const createdCategories = [];
    for (const cat of categories) {
      const c = await Category.create(cat);
      createdCategories.push(c);
    }

    const customers = [];
    for (let i = 1; i <= 5; i++) {
      const u = await User.create({
        fullName: `Customer ${i}`,
        email: `customer${i}@example.com`,
        password: await hashPassword("password123"),
        role: "customer",
        phoneVerified: true,
        latitude: -1.9441 + Math.random() * 0.1,
        longitude: 30.0619 + Math.random() * 0.1,
      });
      customers.push(u);
    }

    const providers = [
      { email: "jean.plumber@example.com", fullName: "Jean Baptiste", phone: "+250788111111", businessName: "Jean's Plumbing", description: "Experienced plumber with 8 years in Kigali", experience: "8 years in residential and commercial plumbing", latitude: -1.9441, longitude: 30.0619, rating: 4.8, totalReviews: 24, completedJobs: 45, responseRate: 95, responseTime: 15, isAvailable: true, availableUntil: new Date(Date.now() + 86400000 * 7), verificationStatus: "VERIFIED" },
      { email: "marie.tailor@example.com", fullName: "Marie Claire", phone: "+250788222222", businessName: "Marie's Fashion House", description: "Professional tailor specializing in modern and traditional Rwandan wear", experience: "5 years in fashion design and tailoring", latitude: -1.9532, longitude: 30.0605, rating: 4.6, totalReviews: 18, completedJobs: 32, responseRate: 90, responseTime: 20, isAvailable: true, availableUntil: new Date(Date.now() + 86400000 * 5), verificationStatus: "VERIFIED" },
      { email: "patrick.electric@example.com", fullName: "Patrick Niyonzima", phone: "+250788333333", businessName: "Patrick Electrical Solutions", description: "Licensed electrician for homes and offices", experience: "6 years in electrical installations and maintenance", latitude: -1.9300, longitude: 30.0800, rating: 4.9, totalReviews: 31, completedJobs: 56, responseRate: 98, responseTime: 10, isAvailable: true, availableUntil: new Date(Date.now() + 86400000 * 3), verificationStatus: "VERIFIED" },
      { email: "grace.beauty@example.com", fullName: "Grace Uwimana", phone: "+250788444444", businessName: "Grace Beauty Lounge", description: "Hair stylist and makeup artist", experience: "4 years in beauty and personal care", latitude: -1.9500, longitude: 30.0500, rating: 4.7, totalReviews: 15, completedJobs: 28, responseRate: 92, responseTime: 25, isAvailable: true, availableUntil: new Date(Date.now() + 86400000 * 4), verificationStatus: "VERIFIED" },
      { email: "emmanuel.clean@example.com", fullName: "Emmanuel Habimana", phone: "+250788555555", businessName: "Emmanuel Cleaning Services", description: "Reliable home and office cleaning", experience: "3 years in commercial and residential cleaning", latitude: -1.9600, longitude: 30.0700, rating: 4.5, totalReviews: 12, completedJobs: 20, responseRate: 88, responseTime: 30, isAvailable: false, availableUntil: new Date(Date.now() - 86400000), verificationStatus: "VERIFIED" },
    ];

    const createdProviders = [];
    for (const p of providers) {
      const user = await User.create({ fullName: p.fullName, email: p.email, password: await hashPassword("password123"), role: "provider", phoneVerified: true, latitude: p.latitude, longitude: p.longitude });
      const profile = await ProviderProfile.create({ userId: user.id, ...p });
      createdProviders.push({ user, profile });
    }

    const servicesData = [
      { providerIndex: 0, categoryIndex: 0, name: "Fix Leaking Sink", description: "Repair leaking kitchen or bathroom sink", minPrice: 15000, maxPrice: 25000, pricingType: "FIXED", estimatedDuration: 60 },
      { providerIndex: 0, categoryIndex: 0, name: "Install Toilet", description: "New toilet installation or replacement", minPrice: 25000, maxPrice: 40000, pricingType: "FIXED", estimatedDuration: 90 },
      { providerIndex: 0, categoryIndex: 0, name: "General Pipe Repair", description: "Fix burst pipes, unclog drains", minPrice: 20000, maxPrice: 35000, pricingType: "ESTIMATE", estimatedDuration: 120 },
      { providerIndex: 1, categoryIndex: 2, name: "Men's Suit Tailoring", description: "Custom suit made to measure", minPrice: 35000, maxPrice: 80000, pricingType: "FIXED", estimatedDuration: 1440 },
      { providerIndex: 1, categoryIndex: 2, name: "Dress Alterations", description: "Hemming, taking in/out, repairs", minPrice: 5000, maxPrice: 15000, pricingType: "FIXED", estimatedDuration: 60 },
      { providerIndex: 1, categoryIndex: 2, name: "Traditional Rwandan Wear", description: "Custom imbeju, isiagu, and umushanana", minPrice: 45000, maxPrice: 120000, pricingType: "NEGOTIABLE", estimatedDuration: 2880 },
      { providerIndex: 2, categoryIndex: 1, name: "Home Wiring", description: "Complete house wiring and electrical setup", minPrice: 50000, maxPrice: 200000, pricingType: "ESTIMATE", estimatedDuration: 480 },
      { providerIndex: 2, categoryIndex: 1, name: "Lighting Installation", description: "Ceiling lights, chandeliers, outdoor lighting", minPrice: 15000, maxPrice: 50000, pricingType: "FIXED", estimatedDuration: 120 },
      { providerIndex: 2, categoryIndex: 1, name: "Electrical Repair", description: "Fix faulty outlets, switches, breakers", minPrice: 10000, maxPrice: 30000, pricingType: "HOURLY", estimatedDuration: 60 },
      { providerIndex: 3, categoryIndex: 3, name: "Hair Braiding", description: "Box braids, cornrows, crochet", minPrice: 8000, maxPrice: 25000, pricingType: "FIXED", estimatedDuration: 180 },
      { providerIndex: 3, categoryIndex: 3, name: "Makeup Application", description: "Bridal, party, or everyday makeup", minPrice: 15000, maxPrice: 50000, pricingType: "FIXED", estimatedDuration: 60 },
      { providerIndex: 3, categoryIndex: 3, name: "Hair Relaxing & Treatment", description: "Relaxer, deep conditioning, scalp treatment", minPrice: 10000, maxPrice: 30000, pricingType: "HOURLY", estimatedDuration: 90 },
      { providerIndex: 4, categoryIndex: 4, name: "Home Deep Cleaning", description: "Full house deep cleaning including kitchen and bathrooms", minPrice: 25000, maxPrice: 50000, pricingType: "FIXED", estimatedDuration: 240 },
      { providerIndex: 4, categoryIndex: 4, name: "Office Cleaning", description: "Daily or weekly office cleaning", minPrice: 30000, maxPrice: 80000, pricingType: "NEGOTIABLE", estimatedDuration: 120 },
    ];

    for (const s of servicesData) {
      await Service.create({
        providerId: createdProviders[s.providerIndex].profile.id,
        categoryId: createdCategories[s.categoryIndex].id,
        name: s.name,
        description: s.description,
        minPrice: s.minPrice,
        maxPrice: s.maxPrice,
        pricingType: s.pricingType,
        estimatedDuration: s.estimatedDuration,
      });
    }

    const availabilityData = [
      { providerIndex: 0, dayOfWeek: 1, startTime: "08:00:00", endTime: "17:00:00" },
      { providerIndex: 0, dayOfWeek: 2, startTime: "08:00:00", endTime: "17:00:00" },
      { providerIndex: 0, dayOfWeek: 3, startTime: "08:00:00", endTime: "17:00:00" },
      { providerIndex: 0, dayOfWeek: 4, startTime: "08:00:00", endTime: "17:00:00" },
      { providerIndex: 0, dayOfWeek: 5, startTime: "08:00:00", endTime: "17:00:00" },
      { providerIndex: 1, dayOfWeek: 1, startTime: "09:00:00", endTime: "18:00:00" },
      { providerIndex: 1, dayOfWeek: 2, startTime: "09:00:00", endTime: "18:00:00" },
      { providerIndex: 1, dayOfWeek: 3, startTime: "09:00:00", endTime: "18:00:00" },
      { providerIndex: 1, dayOfWeek: 4, startTime: "09:00:00", endTime: "18:00:00" },
      { providerIndex: 1, dayOfWeek: 5, startTime: "09:00:00", endTime: "18:00:00" },
      { providerIndex: 2, dayOfWeek: 1, startTime: "07:00:00", endTime: "18:00:00" },
      { providerIndex: 2, dayOfWeek: 2, startTime: "07:00:00", endTime: "18:00:00" },
      { providerIndex: 2, dayOfWeek: 3, startTime: "07:00:00", endTime: "18:00:00" },
      { providerIndex: 2, dayOfWeek: 4, startTime: "07:00:00", endTime: "18:00:00" },
      { providerIndex: 2, dayOfWeek: 5, startTime: "07:00:00", endTime: "18:00:00" },
      { providerIndex: 3, dayOfWeek: 1, startTime: "10:00:00", endTime: "19:00:00" },
      { providerIndex: 3, dayOfWeek: 2, startTime: "10:00:00", endTime: "19:00:00" },
      { providerIndex: 3, dayOfWeek: 3, startTime: "10:00:00", endTime: "19:00:00" },
      { providerIndex: 3, dayOfWeek: 4, startTime: "10:00:00", endTime: "19:00:00" },
      { providerIndex: 3, dayOfWeek: 5, startTime: "10:00:00", endTime: "19:00:00" },
      { providerIndex: 3, dayOfWeek: 6, startTime: "10:00:00", endTime: "19:00:00" },
    ];

    for (const a of availabilityData) {
      await Availability.create({
        providerId: createdProviders[a.providerIndex].profile.id,
        dayOfWeek: a.dayOfWeek,
        startTime: a.startTime,
        endTime: a.endTime,
      });
    }

    const portfolioData = [
      { providerIndex: 0, title: "Kitchen Renovation - Kacyiru", description: "Complete kitchen plumbing for a home in Kacyiru", imageUrl: "https://example.com/portfolio1.jpg" },
      { providerIndex: 0, title: "Bathroom Installation - Kimihurura", description: "New bathroom fixtures and pipes", imageUrl: "https://example.com/portfolio2.jpg" },
      { providerIndex: 1, title: "Wedding Gown - Custom", description: "Custom wedding dress with Rwandan-inspired details", imageUrl: "https://example.com/portfolio3.jpg" },
      { providerIndex: 1, title: "Men's Suit - Business", description: "Tailored business suit for a corporate client", imageUrl: "https://example.com/portfolio4.jpg" },
      { providerIndex: 2, title: "Office Complex Wiring", description: "Full electrical wiring for a new office building", imageUrl: "https://example.com/portfolio5.jpg" },
      { providerIndex: 3, title: "Bridal Makeup", description: "Bridal makeup for a wedding in Kigali", imageUrl: "https://example.com/portfolio6.jpg" },
    ];

    for (const p of portfolioData) {
      const pi = p.providerIndex !== undefined ? p.providerIndex : 0;
      await Portfolio.create({
        providerId: createdProviders[pi].profile.id,
        title: p.title,
        description: p.description,
        imageUrl: p.imageUrl,
      });
    }

    console.log("Marketplace seed data created successfully!");
    console.log("Admin: admin@kigalimarket.rw / admin123");
    console.log("Provider emails:", providers.map(p => `${p.email} / password123`));
    console.log("Customer emails:", customers.map(c => `${c.email} / password123`));
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedMarketplace();
