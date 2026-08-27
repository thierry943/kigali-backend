import express from "express";
import { searchProviders, searchServices } from "../controllers/search.js";

const SearchRoutes = express.Router();

SearchRoutes.get("/api/search/providers", searchProviders);
SearchRoutes.get("/api/search/services", searchServices);

export default SearchRoutes;
