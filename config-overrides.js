const webpack = require('webpack');

module.exports = function override(config, env) {
    // Add the polyfill for 'crypto'
    config.resolve.fallback = {
        ...config.resolve.fallback,
        'crypto': require.resolve('crypto-browserify'),
        'fs': false, // 'fs' is a Node.js specific module, not needed in browser
    };

    // Add a polyfill for 'stream' if needed by other dependencies
    // config.resolve.fallback = {
    //     ...config.resolve.fallback,
    //     'stream': require.resolve('stream-browserify'),
    // };

    // Add the Webpack plugin for Node.js globals if needed
    // config.plugins = (
    //     config.plugins || []
    // ).concat([
    //     new webpack.ProvidePlugin({
    //         process: 'process/browser',
    //         Buffer: ['buffer', 'Buffer'],
    //     }),
    // ]);

    config.ignoreWarnings = [
        (warning) =>
            warning.module &&
            warning.module.resource.includes('face-api.js') &&
            warning.message.includes('Failed to parse source map'),
    ];

    config.devServer = {
        ...config.devServer,
        port: 3001,
    };

    return config;
};