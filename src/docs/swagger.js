// ============================================
// 📖 SWAGGER API DOCUMENTATION SPECIFICATION
// ============================================
// This file defines the complete OpenAPI specification for our API.
// Swagger-UI will render this as an interactive documentation page at /docs.
//
// The OpenAPI specification is a standard format for describing REST APIs.
// It documents every endpoint, what parameters it accepts, and what responses it returns.

import { response } from "express";
import { type } from "os";
import path from "path";
import swaggerJsdoc from "swagger-jsdoc";

// The main definition object — describes the entire API
const swaggerDefinition = {
  openapi: "3.0.0",          // Use the latest OpenAPI version
  info: {
    title: "dev sale API",
    version: "1.0.0",
  },
  components: {
    // Define authentication methods used by the API
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",    // Indicates this uses JWT tokens
      },
    },
    // Define reusable data schemas (models) that endpoints can reference
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          fullName: { type: "string" },
          email: { type: "string", format: "email" },
          PhoneNumber: { type: "string" },
          password: {type: "string"},
          role: { type: "string", enum: ["admin", "customer", "seller"] },
          status: { type: "string", enum: ["active", "inactive", "blocked"] },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      Product: {
        // Placeholder — would define Product fields here
      }
    },
  },
  // Default: all endpoints require a bearer token
  security: [{ bearerAuth: []}],
  // Tags group related endpoints together in the UI
  tags: [
    {
      name: "Users",
      description: "API endpoints for users"
    },
  ],
  // paths: The actual API endpoints and their HTTP methods
  paths: {
    "/api/register": {
      post: {
        summary: "Registering new user in system",
        tags: ["Auth"],          // Group this under the "Auth" tag
        requestBody: {
          required: true,        // Body is required for this endpoint
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  fullName: {type: "string"},
                  email: {type: "string"},
                  PhoneNumber: {type: "string"},
                  password: {type: "string"},
                },
                // These fields must be present in the request
                required: ["fullName", "email", "PhoneNumber", "password"]
              }
            }
          }
        },
        responses: {
          201: {
            description: "user registered successfully"
          },
          400: {
            description: "Bad request",
          }
        }
      }
    }
  }
};

// Generate the final swagger spec object and export it
const swaggerSpec = swaggerJsdoc({definition: swaggerDefinition, apis: []});
export default swaggerSpec;