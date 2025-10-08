/* eslint-disable local/code-no-unexternalized-strings */
const path = require("path");

module.exports = {
	mode: "development",
	entry: "./extensions/void-editor-main/dist/browser/voidEditorMainBrowserMain.js",
	output: {
		path: path.resolve(__dirname, "out-web"),
		filename: "void-editor-web.js",
		library: "VoidEditor",
		libraryTarget: "umd"
	},
	resolve: {
		extensions: [".js", ".json"],
		fallback: {
			"fs": false,
			"crypto": false,
			"child_process": false,
			"path": require.resolve("path-browserify"),
			"os": require.resolve("os-browserify/browser"),
			"stream": require.resolve("stream-browserify"),
			"util": require.resolve("util/"),
			"buffer": require.resolve("buffer/"),
			"process": require.resolve("process/browser"),
			"ssh2": false,
			"ssh2-streams": false,
			"simple-socks": false,
			"@jeanp413/ssh-config": false,
			"glob": false,
			"vscode-languageserver": false,
			"vscode-languageserver-textdocument": false,
			"vscode-css-languageservice": false,
			"vscode-html-languageservice": false,
			"@azure/ms-rest-azure-env": false,
			"vscode-tas-client": false,
			"@vscode/extension-telemetry": false,
			"net": false,
			"tls": false,
			"dns": false,
			"http": false,
			"https": false,
			"zlib": false,
			"url": false,
			"querystring": false,
			"punycode": false,
			"readline": false,
			"repl": false,
			"vm": false,
			"assert": false,
			"constants": false,
			"events": false,
			"timers": false,
			"console": false,
			"cluster": false,
			"domain": false,
			"module": false,
			"sys": false,
			"_stream_duplex": false,
			"_stream_passthrough": false,
			"_stream_readable": false,
			"_stream_transform": false,
			"_stream_writable": false,
			"async_hooks": false,
			"inspector": false,
			"perf_hooks": false,
			"trace_events": false,
			"worker_threads": false
		}
	},
	module: {
		rules: [
			{
				test: /\.js$/,
				exclude: /node_modules/,
				use: {
					loader: "babel-loader",
					options: {
						presets: ["@babel/preset-env"]
					}
				}
			},
			{
				test: /\.css$/,
				use: ["style-loader", "css-loader"]
			},
			{
				test: /\.(png|jpg|gif|svg)$/,
				use: {
					loader: "file-loader",
					options: {
						name: "[name].[ext]",
						outputPath: "assets/"
					}
				}
			},
			{
				test: /\.json$/,
				type: "asset/resource"
			}
		]
	},
	plugins: [
		new (require("webpack")).DefinePlugin({
			"process.env.NODE_ENV": JSON.stringify("development"),
			"process.env.VOID_EDITOR_VERSION": JSON.stringify("1.4.9")
		})
	],
	devtool: "source-map",
	optimization: {
		splitChunks: {
			chunks: "all",
			cacheGroups: {
				vendor: {
					test: /[\\/]node_modules[\\/]/,
					name: "vendors",
					chunks: "all"
				}
			}
		}
	},
	externals: {
		"vscode": "commonjs vscode"
	},
	stats: {
		colors: true,
		modules: false,
		children: false,
		chunks: false,
		chunkModules: false
	}
};