// Creates an owner account for the dashboard, or gives one a new password:
//   npm run admin -- you@example.org "Your name"
import { PrismaClient } from "@prisma/client";
import { hashPassword, temporaryPassword } from "../lib/password.mjs";

const [email = "", name = "Administrator"] = process.argv.slice(2);
if (!/^\S+@\S+\.\S+$/.test(email)) {
  console.error('Use it like this: npm run admin -- you@example.org "Your name"');
  process.exit(1);
}

const db = new PrismaClient();
const password = temporaryPassword();
const access = {
  passwordHash: await hashPassword(password),
  temporary: true,
  owner: true,
};
const account = await db.admin.upsert({
  where: { email: email.toLowerCase() },
  create: { email: email.toLowerCase(), name, ...access },
  update: access,
});
await db.adminSession.deleteMany({ where: { adminId: account.id } });
await db.$disconnect();

console.log(`Email:              ${account.email}`);
console.log(`Temporary password: ${password}`);
console.log("You'll choose your own password when you first sign in at /admin.");
