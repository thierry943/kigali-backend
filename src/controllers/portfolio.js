import Portfolio from "../database/models/portfolio.js";

export const createPortfolio = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const item = await Portfolio.create({ providerId: profile.id, ...req.body });
    res.status(201).json({ message: "Portfolio item created", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyPortfolio = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const items = await Portfolio.findAll({ where: { providerId: profile.id } });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProviderPortfolio = async (req, res) => {
  try {
    const items = await Portfolio.findAll({ where: { providerId: req.params.providerId } });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deletePortfolio = async (req, res) => {
  try {
    const item = await Portfolio.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: "Portfolio item not found" });
    await item.destroy();
    res.status(200).json({ message: "Portfolio item deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
