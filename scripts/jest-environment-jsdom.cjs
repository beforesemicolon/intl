// Use Jest's supported environment extension to select a maintained jsdom release.
// The separate test dependency retains compatibility with the Node 20 test matrix.
const { default: BaseJSDOMEnvironment } = require('@jest/environment-jsdom-abstract');
const jsdom = require('jsdom-test');

module.exports = class JSDOMEnvironment extends BaseJSDOMEnvironment {
  constructor(config, context) {
    super(config, context, jsdom);
  }
};
