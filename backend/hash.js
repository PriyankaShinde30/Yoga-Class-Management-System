const bcrypt = require("bcryptjs");

async function run() {
  const hash = await bcrypt.hash("dash", 10);

  console.log(hash);
}

run();
