export const config = {

    runner: 'local',

    specs: ['./src/tests/**/*.spec.ts'],
    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        acceptInsecureCerts: true,
    }],

    logLevel: 'info',

    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework: 'mocha',

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },

    reporters: [
        'spec',
    ],
};
