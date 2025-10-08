const { Command } = require("commander");
const program = new Command();

program
  .name("profiles-cli")
  .description("CLI to Create user profile")
  .version("1.0.0");

program
  .command("create-profile")
  .alias("cp")
  .description("Create a new user profile")
  .argument("<username>", "Username for the profile")
  .argument("<phone>", "Phone number for the profile")
  .option("-e, --email <email>", "Email address of the user")
  .action((username, phone, options) => {
    console.log("Creating profile...");
    console.log(`Username: ${username}`);
    console.log(`Phone: ${phone}`);
  });

program.parse(process.argv);
