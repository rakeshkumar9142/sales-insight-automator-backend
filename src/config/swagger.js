const swaggerUI = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Sales Insight Automator API",
            version: "1.0.0"
        }
    },
    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app) {

    app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

}

module.exports = swaggerDocs;