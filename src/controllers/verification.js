import Verification from "../database/models/verification.js";

export const submitVerification = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const item = await Verification.create({ providerId: profile.id, ...req.body });
    res.status(201).json({ message: "Verification submitted", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getMyVerifications = async (req, res) => {
  try {
    const profile = await require("../database/models/providerProfile.js").default.findOne({
      where: { userId: req.user.id },
    });
    if (!profile) return res.status(404).json({ message: "Provider profile not found" });

    const items = await Verification.findAll({ where: { providerId: profile.id } });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const reviewVerification = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const item = await Verification.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: "Verification not found" });

    await item.update({ status, adminNote, reviewedBy: req.user.id, reviewedAt: new Date() });

    if (status === "VERIFIED") {
      await require("../database/models/providerProfile.js").default.update(
        { verificationStatus: "VERIFIED" },
        { where: { id: item.providerId } }
      );
    } else if (status === "REJECTED") {
      await require("../database/models/providerProfile.js").default.update(
        { verificationStatus: "REJECTED" },
        { where: { id: item.providerId } }
      );
    }

    res.status(200).json({ message: "Verification updated", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
