const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
const {PORT} = require('./config/serverconfig');
const ratelimit = require('express-rate-limit');


//M1 by using routes
// const apiRoutes = require('./routes/index');
// const SetupServer = async () => {
//     const app = express();
//     app.use(morgan('combined'));
//     // app.use(bodyParser.urlencoded({ extended: true }));
//     // app.use(bodyParser.json());
//     app.use('/api' , apiRoutes);

//     app.listen(PORT,async () => {
//         console.log(PORT);
//         console.log(`Server is running on http://localhost:${PORT}`);
        
//     })
// }

// SetupServer();





const serviceMap = {
    '/api/v1/city': 'http://localhost:3000',
    '/api/v1/flight': 'http://localhost:3001'
};

const limiter = ratelimit({
    windowMs: 2 * 60 * 1000, // 2 minutes
    max: 5 // limit each IP to 5 requests per windowMs
  });
  
  const SetupServer = async () => {
      const app = express();
      app.use(morgan('combined'));
      app.use(limiter);
  
      Object.entries(serviceMap).forEach(([route, target]) => {
          app.use(route, createProxyMiddleware({
              target,
              changeOrigin: true,
              pathRewrite: { '^/': route }, // rewrite stripped `/` → full backend path
              logLevel: 'debug'
          }));
      });
  
      app.listen(PORT, () => {
          console.log(`Server running at http://localhost:${PORT}`);
      });
  };
  
  SetupServer();


  /*

Client calls:

http://localhost:<PORT>/api/v1/city
Express matches /api/v1/city in app.use(route, proxy)
Strips /api/v1/city
Proxy sees /

pathRewrite:

^/  →  /api/v1/city

Proxy sends request to backend:

http://localhost:3000/api/v1/city

   */