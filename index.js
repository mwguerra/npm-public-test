/**
 * A public test package for PackGrid NPM registry testing.
 * @module @mwguerra/npm-public-test
 */

/**
 * Returns a greeting message.
 * @param {string} name - The name to greet.
 * @returns {string} A greeting message.
 */
function greet(name) {
  return `Hello, ${name}! This is from the public NPM package.`;
}

/**
 * Returns package information.
 * @returns {object} Package metadata.
 */
function getPackageInfo() {
  return {
    name: '@mwguerra/npm-public-test',
    version: '1.0.0',
    type: 'public',
    registry: 'packgrid'
  };
}

module.exports = { greet, getPackageInfo };
