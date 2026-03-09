module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],   // Обов’язково
    plugins: ['nativewind/babel'],    // Плагін NativeWind
  };
};