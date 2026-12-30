module.exports = {
    preset: 'ts-jest',
    testEnvironment: '<rootDir>/scripts/jest-environment-jsdom.cjs',
    testMatch: ['**/src/**/*.spec.ts'],
}
