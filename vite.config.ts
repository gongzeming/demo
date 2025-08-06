import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer'
import fs from 'fs'
import path from 'path'
import postcssPresetEnv from 'postcss-preset-env'
import { defineConfig } from 'vite'
// import dts from "vite-plugin-dts";
import { createHtmlPlugin } from 'vite-plugin-html'
import requireTransform from 'vite-plugin-require-transform'
import { createHash } from 'crypto'
import legacy from '@vitejs/plugin-legacy'
const packageJsonPath = path.resolve(__dirname, './package.json')
const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf-8')
const packageJson = JSON.parse(packageJsonContent)
const version = packageJson.version
const hash = createHash('md5').update(String(new Date().getTime())).digest('hex').slice(0, 8)

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    https: {
      key: fs.readFileSync('./key.pem'),
      cert: fs.readFileSync('./cert.pem'),
    },
    host: 'dev.jd.com',
    open: true,
    proxy: {
      '/api/': {
        target: 'http://beta-jdg.jd.com/',
        changeOrigin: true,
        // pathRewrite: {
        //   '^/api': '',
        // },
      },
      '/role': {
        target: 'http://beta-jdg.jd.com/',
        changeOrigin: true,
        // pathRewrite: {
        //   '^/api': '',
        // },
      },
    },
  },
  base: `//storage.360buyimg.com/retail-mall/pc_settlement/pro/${version}/`,
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.json', '.css', '.scss'],
    alias: {
      '@app': path.resolve(__dirname, './src'),
    },
  },

  build: {
    target: 'es2015',
    outDir: 'dist',
    copyPublicDir: false,
    assetsDir: 'js',
    cssTarget: 'chrome61',
    // lib: {
    //   entry: "src/main.tsx",
    //   name: "yx_home",
    //   fileName: "main",
    // },
    rollupOptions: {
      // external: ["react", "react-dom"],

      output: {
        entryFileNames: `js/[name].${hash}.js`,
        chunkFileNames: `js/[name].${hash}.js`,
        // assetFileNames: `assets/[name][hash:10].[ext]`,
        // globals: {
        //   react: "react",
        //   "react-dom": "react-dom",
        // },
        // manualChunks: () => {
        //   return "abc";
        // },
        assetFileNames(assetInfo: any) {
          // if (assetInfo.name.endsWith('.css')) {
          //   return 'css/[name].[hash:6].css'
          // }
          // if (assetInfo.name.endsWith('.js')) {
          //   return 'js/[name].[hash:6].js'
          // }
          // const imgExts = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico']
          // if (imgExts.some((ext) => assetInfo.name.endsWith(ext))) {
          //   return 'imgs/[name].[hash:6].[ext]'
          // }
          // return 'assets/[name].[hash:6].[ext]'
          if (assetInfo.name.endsWith('.css')) {
            return `css/[name].${hash}.css` // CSS 文件
          } else {
            return 'assets/[name].[hash].[extname]' // 其他资源文件
          }
        },
      },
    },
  },
  plugins: [
    react(),
    requireTransform({
      // fileRegex: /.js$|.tsx$|.png$|.ts$|.jpg$/,
      fileRegex: /^(?!.*node_modules).*(.js$|.tsx$|.png$|.ts$|.jpg$)/,
    }),
    createHtmlPlugin({
      inject: {
        data: {
          publicPath: `//storage.360buyimg.com/retail-mall/main_search/pro/${version}/`, // 从环境变量获取publicPath值
        },
      },
    }),
    legacy({
      targets: ['chrome <= 60', 'safari <=10', 'edge <=13', 'not ie <= 8'],
      // additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
      // renderLegacyChunks: true,
      // renderModernChunks: true,
      // modernPolyfills: [
      //   // Safari 11 has modules, but throws > ReferenceError: Can't find variable: globalThis
      //   'es.global-this',
      // ],
    }),
    // legacy({
    //   targets: ['defaults', 'not ie <= 8', 'chrome 69', 'Chrome >= 49'], //需要兼容的目标列表，可以设置多个
    //   additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
    //   renderLegacyChunks: true,
    //   polyfills: [
    //     'es.promise.all-settled',
    //     // 'es.object.entries',
    //     // 'es.symbol',
    //     // 'es.array.filter',
    //     'es.promise',
    //     'es.promise.finally',
    //     // 'es/map',
    //     // 'es/set',
    //     // 'es.array.for-each',
    //     // 'es.object.define-properties',
    //     // 'es.object.define-property',
    //     // 'es.object.get-own-property-descriptor',
    //     // 'es.object.get-own-property-descriptors',
    //     // 'es.object.keys',
    //     // 'es.object.to-string',
    //     // 'web.dom-collections.for-each',
    //     // 'esnext.global-this',
    //     // 'esnext.string.match-all',
    //   ],
    //   // modernPolyfills: ['es.promise.all-settled', 'es.object.entries'],
    // }),
  ],
  css: {
    postcss: {
      plugins: [
        postcssPresetEnv(),
        autoprefixer({
          overrideBrowserslist: ['Android > 4.1', 'iOS > 7.1', 'Chrome > 31', 'ff > 31', 'ie >= 8', '> 1%'],
        }),
      ],
    },
  },
})
