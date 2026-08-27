// ============================================
// 📖 SWAGGER API DOCUMENTATION SETUP
// ============================================
// Swagger automatically generates interactive API documentation.
// Developers can test endpoints directly from the browser at /docs.

import swaggerJsdoc from "swagger-jsdoc";
// swagger-jsdoc reads JSDoc comments in your code and generates an OpenAPI spec.

// ============================================
// ⚙️ SWAGGER CONFIGURATION OPTIONS
// ============================================

const options = {
  // The "definition" object describes the overall API (metadata, security, etc.)
  definition: {
    openapi: "3.0.0",  // Use OpenAPI version 3 — the modern standard
    info: {
      title: "dev sale API",
      version: "1.0.0",
    },
    component: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",  // Tells Swagger these routes need a JWT token
        }
      }
    }
  },
  // Paths to files containing JSDoc-style @swagger annotations
  apis: [ "./src/docs/*.yaml"],
}

// Generate and export the swagger specification object.
export default swaggerJsdoc(options);