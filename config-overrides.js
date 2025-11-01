const webpack = require('webpack');

module.exports = {
    webpack: function(config, env) {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            'crypto': require.resolve('crypto-browserify'),
            'fs': false,
        };

        config.ignoreWarnings = [
            (warning) =>
                warning.module &&
                warning.module.resource.includes('face-api.js') &&
                warning.message.includes('Failed to parse source map'),
        ];

        return config;
    },
    devServer: function(configFunction) {
        return function(proxy, allowedHost) {
            const config = configFunction(proxy, allowedHost);
            config.port = 3001;
            config.onBeforeSetupMiddleware = undefined;
            config.onAfterSetupMiddleware = undefined;
            return config;
        };
    }
};