import {legacyPlugin} from '@web/dev-server-legacy';
import {playwrightLauncher} from '@web/test-runner-playwright';

const mode = process.env.MODE || 'dev';
if (!['dev', 'prod'].includes(mode)) {
  throw new Error(`MODE must be "dev" or "prod", was "${mode}"`);
}

const browsers = {
  chromium: playwrightLauncher({product: 'chromium'}),
  firefox: playwrightLauncher({product: 'firefox'}),
  webkit: playwrightLauncher({product: 'webkit'}),
};

const pickBrowsers = () => {
  const list = process.env.BROWSERS?.split(',');
  if (!list) return [browsers.chromium];
  return list.map((b) => {
    if (!browsers[b]) throw new Error(`No browser named '${b}'`);
    return browsers[b];
  });
};

export default {
  rootDir: '.',
  files: ['./test/**/*_test.js', './test/**/*.test.js'],
  nodeResolve: {exportConditions: mode === 'dev' ? ['development'] : []},
  preserveSymlinks: true,
  browsers: pickBrowsers(),
  testFramework: {
    config: {
      ui: 'bdd',
      timeout: 60000,
    },
  },
  coverageConfig: {
    include: ['src/app/**/*.js', 'src/components/**/*.js'],
    exclude: ['**/node_modules/**', '**/test/**'],
    report: true,
    reporter: ['text', 'lcov'],
  },

  plugins: [
    legacyPlugin({
      polyfills: {
        webcomponents: true,
        custom: [
          {
            name: 'lit-polyfill-support',
            path: 'node_modules/lit/polyfill-support.js',
            test: "!('attachShadow' in Element.prototype) || !('getRootNode' in Element.prototype) || (window.ShadyDOM && window.ShadyDOM.force)",
            module: false,
          },
        ],
      },
    }),
  ],
};
