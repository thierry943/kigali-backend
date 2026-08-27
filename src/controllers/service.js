import Service from "../database/models/service.js";
import { Op } from "sequelize";

export const getAllServices = async (req, res) => {
  try {
    const { categoryId, providerId, search } = req.query;
    const where = { isActive: true };
    if (categoryId) where.categoryId = categoryId;
    if (providerId) where.providerId = providerId;
    if (search) where.name = { [Op.iLike]: `%${search}%` };

    const services = await Service.findAll({ where });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.status(200).json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ message: "Service created", service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    await service.update(req.body);
    res.status(200).json({ message: "Service updated", service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    await service.destroy();
    res.status(200).json({ message: "Service deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
