const path = require('path');

module.exports = {
  module: {
    rules: [
      {
        test: /\.ttf$/,
        type: 'asset/resource',
      },
      {
        test: /\.css$/,
         include: [

          path.resolve(__dirname, 'node_modules/monaco-editor'),
        ],

        use: [
          'style-loader',
          'css-loader'
        ],
      },
    ],
  },
};
