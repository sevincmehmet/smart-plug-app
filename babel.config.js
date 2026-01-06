module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          alias: {
            stream: "stream-browserify",
            buffer: "buffer",
            path: "path-browserify",
            process: "process/browser",
          },
        },
      ],
      "react-native-reanimated/plugin", // 👈 Mutlaka en sonda olmalı!
    ],
  };
};
