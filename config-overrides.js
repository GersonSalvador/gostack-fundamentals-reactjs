const jestConfig = require('./jest.config');

module.exports = {
  jest(config) {
    config.preset = jestConfig.preset;
    config.reporters = jestConfig.reporters;
    // react-scripts 4+ enables resetMocks by default; the tests rely on module mock implementations
    config.resetMocks = false;
    return config;
  },
};
