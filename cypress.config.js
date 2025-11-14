import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",

    supportFile: "cypress/support/e2e.js",

    specPattern: "cypress/e2e/**/*.{cy,spec}.{js,jsx,ts,tsx}",

   
    setupNodeEvents(on, config) {
      // implement node event listeners here if needed
      return config;
    },
  },
});
