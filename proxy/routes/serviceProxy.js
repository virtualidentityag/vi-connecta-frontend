/**
 * Reverse proxy middleware for /service/* endpoints
 * Proxies requests to https://familien.develop.onlineberatung.net
 */
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = () => [
	{
		name: 'service-reverse-proxy',
		path: '/service',
		skipProxyPath: true, // Don't prepend proxyPath to this route
		middleware: createProxyMiddleware({
			target: 'https://familien.develop.onlineberatung.net',
			changeOrigin: true,
			secure: true,
			ws: true,
			logLevel: process.env.NODE_ENV === 'production' ? 'warn' : 'debug'
		})
	}
];

