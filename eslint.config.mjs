module.exports = {
  env: {
    node: true,
    es2021: true
  },
  ignorePatterns: ["dist/", "node_modules/"],
  rules: {
    "no-undef": "off",
    "no-unused-vars": "warn"
  }
};