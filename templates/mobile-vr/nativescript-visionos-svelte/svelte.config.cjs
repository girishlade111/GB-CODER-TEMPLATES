const sveltePreprocess = require('svelte-preprocess');
const svelteNativePreprocessor = require('@nativescript-community/svelte-native-preprocessor');

module.exports = {
  preprocess: [sveltePreprocess(), svelteNativePreprocessor()],
};
