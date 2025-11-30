module.exports = (api) => {
  const isTest = api.env('test');
  
  return {
    presets: [
      [
        '@babel/preset-env',
        {
          targets: {
            node: 'current',
          },
          useBuiltIns: 'usage',
          corejs: 3,
          modules: isTest ? 'auto' : false,
        },
      ],
    ],
    plugins: [
      ['@babel/plugin-transform-runtime', {
        regenerator: true,
        useESModules: !isTest,
      }],
    ],
  };
};
