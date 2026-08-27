import ProviderProfile from "../database/models/providerProfile.js";
import Service from "../database/models/service.js";
import Category from "../database/models/category.js";
import { haversine } from "../utils/distance.js";
import { Op } from "sequelize";

export const searchProviders = async (req, res) => {
  try {
    const { service, category, lat, lng, maxDistance, availableNow, minRating, maxPrice, minPrice } = req.query;

    const where = { isActive: true, verificationStatus: "VERIFIED" };
    if (availableNow === "true") {
      where.isAvailable = true;
      where.availableUntil = { [Op.gt]: new Date() };
    }
    if (minRating) where.rating = { [Op.gte]: parseFloat(minRating) };

    let providers = await ProviderProfile.findAll({ where });

    if (service || category) {
      const serviceWhere = {};
      if (service) serviceWhere.name = { [Op.iLike]: `%${service}%` };
      if (category) serviceWhere.categoryId = category;

      const services = await Service.findAll({ where: serviceWhere, attributes: ["providerId"] });
      const providerIds = services.map((s) => s.providerId);
      providers = providers.filter((p) => providerIds.includes(p.id));
    }

    if (maxPrice || minPrice) {
      const serviceWhere = {};
      if (maxPrice) serviceWhere.maxPrice = { [Op.lte]: parseFloat(maxPrice) };
      if (minPrice) serviceWhere.minPrice = { [Op.gte]: parseFloat(minPrice) };

      const services = await Service.findAll({ where: serviceWhere, attributes: ["providerId"] });
      const providerIds = services.map((s) => s.providerId);
      providers = providers.filter((p) => providerIds.includes(p.id));
    }

    if (lat && lng) {
      const latNum = parseFloat(lat);
      const lngNum = parseFloat(lng);
      const distanceKm = maxDistance ? parseFloat(maxDistance) : Infinity;

      providers = providers
        .map((p) => {
          if (!p.latitude || !p.longitude) return null;
          const distance = haversine(latNum, lngNum, p.latitude, p.longitude);
          return { ...p.dataValues, distance };
        })
        .filter((p) => p !== null && p.distance <= distanceKm)
        .sort((a, b) => a.distance - b.distance);
    }

    res.status(200).json(providers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const searchServices = async (req, res) => {
  try {
    const { category, provider, minPrice, maxPrice } = req.query;
    const where = { isActive: true };
    if (category) where.categoryId = category;
    if (provider) where.providerId = provider;
    if (minPrice) where.minPrice = { [Op.gte]: parseFloat(minPrice) };
    if (maxPrice) where.maxPrice = { [Op.lte]: parseFloat(maxPrice) };

    const services = await Service.findAll({ where });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
