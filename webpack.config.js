/* eslint-disable @typescript-eslint/no-var-requires */
const NodePolyfillPlugin = require("node-polyfill-webpack-plugin");
const path = require("path");
const CheckerPlugin = require("fork-ts-checker-webpack-plugin");
const webpack = require("webpack");
const ReactRefreshWebpackPlugin = require("@pmmmwh/react-refresh-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

require("dotenv").config();

const resolve = path.resolve.bind(path, __dirname);

const pathsPlugin = new TsconfigPathsPlugin({
  configFile: "./tsconfig.json"
});

const checkerPlugin = new CheckerPlugin({
  eslint: true,
  reportFiles: ["src/**/*.{ts,tsx}"]
});

const htmlWebpackPlugin = new HtmlWebpackPlugin({
  filename: "index.html",
  hash: true,
  template: "./src/index.html"
});

const environmentPlugin = new webpack.EnvironmentPlugin({
  API_URI: "",
  APP_MOUNT_URI: "/",
  DEMO_MODE: false,
  GTM_ID: "",
  // REACT_APP_B2B: process.env.REACT_APP_B2B,
  REACT_APP_FAVICON: process.env.REACT_APP_FAVICON,
  REACT_APP_LOGO: process.env.REACT_APP_LOGO,
  // REACT_APP_CLIENT_TYPE: process.env.REACT_APP_CLIENT_TYPE,
  REACT_APP_GET_URI: process.env.REACT_APP_GET_URI,
  REACT_APP_REST_URI: process.env.REACT_APP_REST_URI,
  REACT_APP_META_TITLE: process.env.REACT_APP_META_TITLE,
  REACT_APP_GOOGLE_MAP_API: process.env.REACT_APP_GOOGLE_MAP_API,
  REACT_APP_SHOW_PRINT_LABEL: process.env.REACT_APP_SHOW_PRINT_LABEL,
  // REACT_APP_CONTACT_US: process.env.REACT_APP_CONTACT_US,
  // REACT_APP_DISCOUNTS: process.env.REACT_APP_DISCOUNTS,
  REACT_APP_CONTENT_BANNERS: process.env.REACT_APP_CONTENT_BANNERS,
  REACT_APP_CONTENT_HEADER: process.env.REACT_APP_CONTENT_HEADER,
  // REACT_APP_CATALOG_COMBOS: process.env.REACT_APP_CATALOG_COMBOS,
  // REACT_APP_CATALOG_CATEGORIES: process.env.REACT_APP_CATALOG_CATEGORIES,
  // REACT_APP_ORDERS_SUBSCRIPTIONS: process.env.REACT_APP_ORDERS_SUBSCRIPTIONS,
  // REACT_APP_CLIENT_ID: process.env.REACT_APP_CLIENT_ID,
  // REACT_APP_EXTERNAL_CLIENT: process.env.REACT_APP_EXTERNAL_CLIENT,
  // REACT_APP_API_URI: process.env.REACT_APP_API_URI,
  // REACT_APP_GOOGLE_MAPS_API_KEY: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
  REACT_APP_BASE_URI: process.env.REACT_APP_BASE_URI
});

const dashboardBuildPath = "build/dashboard/";

module.exports = (env, argv) => {
  const devMode = argv.mode !== "production";

  if (!process.env.REACT_APP_GET_URI) {
    throw new Error("Environment variable API_URI not set");
  }

  const output = {
    filename: devMode ? "[name].js" : "[name].[contenthash].js",
    path: resolve(dashboardBuildPath),
    publicPath: devMode ? "/" : process.env.STATIC_URL || "/"
  };

  return {
    mode: devMode ? "development" : "production",
    devServer: {
      open: true,
      static: path.resolve(__dirname, "public"),
      historyApiFallback: true,
      port: 9000
    },
    devtool: devMode ? "cheap-module-source-map" : "source-map", // ✅ Fixed `devtool`
    entry: {
      dashboard: "./src/index.tsx"
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx|ts|tsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              presets: [
                "@babel/preset-env",
                "@babel/preset-react",
                "@babel/preset-typescript"
              ],
              plugins: [
                devMode && require.resolve("react-refresh/babel") // Only in dev mode
              ].filter(Boolean)
            }
          }
        },
        {
          test: /\.pdf$/,
          type: "asset/resource",
          generator: {
            filename: "assets/[name][ext]"
          }
        },
        {
          test: /\.(eot|otf|png|svg|jpg|ttf|woff|woff2)$/,
          type: "asset/resource",
          generator: {
            filename: "assets/[name][ext]"
          }
        },
        {
          test: /\.m?js/,
          include: /node_modules/,
          // type: "javascript/auto",
          resolve: {
            fullySpecified: false
          }
        }
      ]
    },
    optimization: {
      splitChunks: devMode
        ? false
        : {
            chunks: "all"
          }
    },
    output,
    plugins: [
      checkerPlugin,
      environmentPlugin,
      htmlWebpackPlugin,
      new NodePolyfillPlugin(),
      devMode && new ReactRefreshWebpackPlugin(),
      devMode && new webpack.HotModuleReplacementPlugin(),
      new webpack.ProvidePlugin({
        process: "process/browser"
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: path.resolve(__dirname, "public/scripts"), // source folder
            to: path.resolve(__dirname, `${dashboardBuildPath}/scripts`) // destination in build
          }
        ]
      })
    ].filter(Boolean),
    resolve: {
      extensions: [".js", ".jsx", ".ts", ".tsx", ".mjs"],
      alias: {
        process: "process/browser"
      },
      plugins: [pathsPlugin],
      fallback: {
        process: require.resolve("process/browser")
      }
    }
  };
};
