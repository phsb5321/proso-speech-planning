/**
 * Standalone Jest configuration for the published speech-planning closure.
 *
 * The pinned sources are byte-identical to Proso revision
 * be3f770fb8790e44421f9783d09f86c1b4ebcc5c. Proso runs them inside its own ESM
 * ts-jest project; this repository transpiles the same unmodified sources to
 * CommonJS so that `npm test` works from a clean clone on any Node >= 20.
 */
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/packages', '<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json' }],
  },
};
