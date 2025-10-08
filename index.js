import { Command } from "commander";
import fs from "fs";
import inquirer from "inquirer";
const program = new Command();
const questions = [
  {
    type: "input",
    name: "username",
    message: "Enter username for the profile:",
    validate: (input) => {
      if (input.trim().length < 3) {
        return "Username must be at least 3 characters long.";
      }
      return true;
    },
  },
  {
    type: "input",
    name: "phone",
    message: "Enter phone number for the profile:",
    validate: (input) => {
      const phoneRegex = /^\d{11}$/;
      if (!phoneRegex.test(input)) {
        return "Phone number must be 11 digits long.";
      }
      return true;
    },
  },
  {
    type: "input",
    name: "email",
    message: "Enter email address for the profile:",
    validate: (input) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input)) {
        return "Invalid email address format.";
      }
      return true;
    },
  },
];

program
  .name("profiles-cli")
  .description("CLI to Create user profile")
  .version("1.0.0");

program
  .command("create-profile")
  .alias("cp")
  .description("Create a new user profile")
  .action(() => {
    inquirer.prompt(questions).then((answers) => {
      if (fs.existsSync("./profiles.json")) {
        fs.readFile("profiles.json", "utf8", (err, data) => {
          if (err && err.code !== "ENOENT") {
            console.error("Error reading file:", err);
            return;
          }
          const profiles = data ? JSON.parse(data) : [];
          profiles.push(answers);
          fs.writeFile(
            "./profiles.json",
            JSON.stringify(profiles),
            "utf8",
            () => {
              console.log("Profile created successfully!");
            }
          );
        });
      } else {
        fs.writeFile(
          "./profiles.json",
          JSON.stringify([answers]),
          "utf8",
          () => {
            console.log("Profile created successfully!");
          }
        );
      }
    });
  });

program.parse(process.argv);
