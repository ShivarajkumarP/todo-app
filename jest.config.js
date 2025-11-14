module.exports = {
    testEnvironment: "jest-environment-jsdom",
    transform: {
        "^.+\\.[jt]sx?$": "babel-jest",
    },
    moduleNameMapper: {
        "\\.(css|less|scss|sass)$": "<rootDir>/src/__mocks__/styleMock.js"
    },
    setupFilesAfterEnv: ["<rootDir>/setupTests.js"]
};
