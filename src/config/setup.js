// setup-createCollection.js
import { connectDB, client } from "./db.js";

try {
  const db = await connectDB();

  // USERS
  await db.createCollection("users", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "name", "email", "password", "rootDirId"],
        properties: {
          _id: { bsonType: "objectId" },
          name: { bsonType: "string", minLength: 3 },
          email: {
            bsonType: "string",
            pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
          },
          password: { bsonType: "string", minLength: 4 },
          rootDirId: { bsonType: "objectId" }
        },
        additionalProperties: false
      }
    },
    validationAction: "error",
    validationLevel: "strict"
  });

  // DIRECTORIES
  await db.createCollection("directories", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "name", "userId", "parentDirId"],
        properties: {
          _id: { bsonType: "objectId" },
          name: { bsonType: "string" },
          userId: { bsonType: "objectId" },
          parentDirId: { bsonType: ["objectId", "null"] }
        },
        additionalProperties: false
      }
    },
    validationAction: "error",
    validationLevel: "strict"
  });

  // FILES
  await db.createCollection("files", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "name", "extension", "userId", "parentDirId"],
        properties: {
          _id: { bsonType: "objectId" },
          name: { bsonType: "string" },
          extension: { bsonType: "string" },
          userId: { bsonType: "objectId" },
          parentDirId: { bsonType: ["objectId", "null"] }
        },
        additionalProperties: false
      }
    },
    validationAction: "error",
    validationLevel: "strict"
  });

  console.log("Collections created with validation ✅");
} catch (err) {
  console.error("Error setting up the database ❌", err);
} finally {
  await client.close();
}
