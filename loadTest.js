const autocannon = require("autocannon");

const instance = autocannon({
  url: "http://localhost:8080/api/auth-services/user-login",
  connections: 20,
  duration: 30,
  method: "POST",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({
    applicationId: "PG001",
    email: "YOUR_REGISTERED_TEST_EMAIL",
    password: "YOUR_TEST_PASSWORD"
  })

}, (error, result) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("Status Codes:", result.statusCodeStats);
  console.log("Successful responses:", result["2xx"]);
  console.log("Non-2xx responses:", result.non2xx);
  console.log("Timeouts:", result.timeouts);
  console.log("Errors:", result.errors);
});

autocannon.track(instance, {
  renderProgressBar: true,
  renderResultsTable: true
});