import ProviderProfile from "../database/models/providerProfile.js";
import User from "../database/models/user.js";
import Service from "../database/models/service.js";
import { haversine } from "../utils/distance.js";
import { Op } from "sequelize";

export const registerAsProvider = async (req, res) => {
  try {
    const userId = req.user.id;
    const existing = await ProviderProfile.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: "Provider profile already exists" });

    const profile = await ProviderProfile.create({ userId, ...req.body });
    await User.update({ role: "provider" }, { where: { id: userId } });
    res.status(201).json({ message: "Provider profile created", profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyProviderProfile = async (req, res) => {
  try {
    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateProviderProfile = async (req, res) => {
  try {
    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });
    await profile.update(req.body);
    res.status(200).json({ message: "Profile updated", profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProviderById = async (req, res) => {
  try {
    const profile = await ProviderProfile.findByPk(req.params.id, {
      include: [{ model: User, as: "user", attributes: ["fullName", "email", "phone"] }],
    });
    if (!profile) return res.status(404).json({ message: "Provider not found" });
    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const toggleAvailability = async (req, res) => {
  try {
    const { isAvailable, availableUntil } = req.body;
    const profile = await ProviderProfile.findOne({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    await profile.update({ isAvailable, availableUntil });
    res.status(200).json({ message: "Availability updated", profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllProviders = async (req, res) => {
  try {
    const { categoryId, availableNow, minRating, maxDistance, lat, lng } = req.query;
    const where = { isActive: true, verificationStatus: "VERIFIED" };
    if (availableNow === "true") {
      where.isAvailable = true;
      where.availableUntil = { [Op.gt]: new Date() };
    }
    if (minRating) where.rating = { [Op.gte]: parseFloat(minRating) };

    let providers = await ProviderProfile.findAll({ where });

    if (categoryId) {
      const services = await Service.findAll({ where: { categoryId }, attributes: ["providerId"] });
      const providerIds = services.map((s) => s.providerId);
      providers = providers.filter((p) => providerIds.includes(p.id));
    }

    if (lat && lng && maxDistance) {
      providers = providers.filter((p) => {
        if (!p.latitude || !p.longitude) return false;
        const distance = haversine(parseFloat(lat), parseFloat(lng), p.latitude, p.longitude);
        return distance <= parseFloat(maxDistance);
      });
    }

    res.status(200).json(providers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
