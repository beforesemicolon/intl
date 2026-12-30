module.exports = {
  transform: {
    '^.+\\.[tj]s$': [
      'ts-jest',
      {
        tsconfig: {
          allowJs: true,
        },
      },
    ],
  },
  transformIgnorePatterns: ['node_modules/(?!@formatjs/)'],
  testEnvironment: '<rootDir>/scripts/jest-environment-jsdom.cjs',
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/index.ts',
    '!src/clients/**/*.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.test.ts',
  ],
  testRegex: './src/.*\\.(test|spec)?\\.(js|ts)$',
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  roots: ['<rootDir>/src'],
  moduleNameMapper: {
    '^@formatjs/intl-durationformat/polyfill$':
      '@formatjs/intl-durationformat/polyfill.js',
  },
  setupFilesAfterEnv: ['<rootDir>/scripts/set-tests-up.cjs'],
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 98,
      lines: 98,
      statements: 98,
    },
  },
};
