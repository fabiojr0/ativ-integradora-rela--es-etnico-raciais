module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // O plugin do Reanimated DEVE ser o último da lista.
    // Ele habilita os "worklets" usados pelas micro-animações (estilo Reacticx).
    plugins: ['react-native-reanimated/plugin'],
  };
};
