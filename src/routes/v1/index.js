const express = require('express');
const router = express.Router();
const {createProxyMiddleware} = require('http-proxy-middleware');

// router.use(
//     '/city',
//     createProxyMiddleware({
//       target: "http://localhost:3000",
//       changeOrigin: true,
//       pathRewrite: { '^/city': '/api/v1/city' } ,// very important,
//       logLevel: 'debug' // optional, for debugging
//     })
//   );
// router.get('/home',(req,res) => {
//     return res.status(201).json({
//         data : "api gateway",
//         success : true,
//         message : "Home page",
//         err : {}
//     })
// })
router.use('/city', createProxyMiddleware({
    target: "http://localhost:3000",
    changeOrigin: true,
    pathRewrite: {
        '^/': '/api/v1/city'
    },
    logLevel: 'debug'
}));

router.use('/flight', createProxyMiddleware({
    target: "http://localhost:3000",
    changeOrigin: true,
    pathRewrite: {
        '^/': '/api/v1/flight'
    }
}));

module.exports = router;