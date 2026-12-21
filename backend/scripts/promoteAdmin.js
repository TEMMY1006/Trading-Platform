
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import pool from "../config/database.js";

const rl = readline.createInterface({ input, output });

try {
  const email = (
    await rl.question("Enter the existing account email: ")
  ).trim().toLowerCase();

  if (!email) {
    throw new Error("Email is required.");
  }

  const result = await pool.query(
    `UPDATE users
     SET role = 'admin'
     WHERE email = $1
     RETURNING id, full_name, email, role`,
    [email]
  );

  if (result.rowCount === 0) {
    console.log("No account found. Register the account first.");
  } else {
    console.log("Administrator account successfully configured:");
    console.table(result.rows);
  }
} catch (error) {
  console.error("Admin setup failed:", error.message);
  process.exitCode = 1;
} finally {
  rl.close();
  await pool.end();
}
