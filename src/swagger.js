const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: { 
            title: 'Personal Horoscope API', 
            version: '1.0.0',
            description: 'API for personalized horoscope readings based on user birth dates and zodiac signs'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: { 
                    type: 'http', 
                    scheme: 'bearer', 
                    bearerFormat: 'JWT' 
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ['./src/routes/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);
console.log("RR swagger spec",swaggerSpec)
module.exports = swaggerSpec;