import Availability from "../database/models/availability.js";

export const setAvailability = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const item = await Availability.create({ providerId: profile.id, ...req.body });
    res.status(201).json({ message: "Availability created", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyAvailability = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const items = await Availability.findAll({ where: { providerId: profile.id } });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAvailability = async (req, res) => {
  try {
    const item = await Availability.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: "Availability not found" });
    await item.destroy();
    res.status(200).json({ message: "Availability deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
