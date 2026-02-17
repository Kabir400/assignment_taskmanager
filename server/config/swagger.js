const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager API",
      version: "1.0.0",
      description: "A simple Express API for managing tasks",
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1",
        description: "Local development server",
      },
      {
        url: "https://your-production-url.com/api/v1",
        description: "Production server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        User: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string" },
            email: { type: "string", format: "email" },
            password: { type: "string", minLength: 8 },
            role: { type: "string", enum: ["user", "admin"], default: "user" },
          },
        },
        Task: {
          type: "object",
          required: ["title"],
          properties: {
            _id: { type: "string", description: "The auto-generated id of the task" },
            title: { type: "string" },
            description: { type: "string" },
            status: { 
              type: "string", 
              enum: ["pending", "in-progress", "completed"],
              default: "pending" 
            },
            priority: {
              type: "string",
              enum: ["low", "medium", "high"],
              default: "medium"
            },
            dueDate: { type: "string", format: "date-time" },
            createdBy: { type: "string", description: "User ID who created the task" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./router/*.js"],
};

module.exports = swaggerJsdoc(options);
