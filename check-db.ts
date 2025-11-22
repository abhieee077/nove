import { db } from "./server/db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";

async function checkDb() {
    try {
        console.log("Checking database connection...");
        const result = await db.select().from(users).limit(1);
        console.log("Database connection successful.");
        console.log("Users found:", result.length);

        console.log("Attempting to create a test user...");
        const testUser = {
            email: "debug_user@example.com",
            firstName: "Debug",
            lastName: "User",
        };

        // Check if exists first
        const existing = await db.select().from(users).where(eq(users.email, testUser.email));
        if (existing.length > 0) {
            console.log("Test user already exists:", existing[0]);
        } else {
            const [created] = await db.insert(users).values(testUser).returning();
            console.log("Test user created:", created);
        }

    } catch (error) {
        console.error("Database check failed:", error);
    } finally {
        process.exit(0);
    }
}

checkDb();
