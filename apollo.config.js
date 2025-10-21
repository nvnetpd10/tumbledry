module.exports = {
  client: {
    addTypename: true,
    includes: ["src/**/*.ts", "src/**/*.tsx"],
    name: "dashboard",
    service: {
      name: "laundreeestageapi",
      url: "https://laundreeestageapi.farziengineer.co/graphql/?source=website"
    }
  }
};
