import mongoose from "mongoose";
import { User } from "../src/models/index.js";

const seedSuperAdmin = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/qrsaas");
    console.log("Connected to MongoDB");

    const email = "maheshvengala4321@gmail.com";
    
    let admin = await User.findOne({ email });
    if (admin) {
      console.log("Super Admin already exists with email:", email);
    } else {
      admin = new User({
        name: "Mahesh Vengala",
        email: email,
        passwordHash: "Mahesh4321@", // In a real app, hash this with bcrypt!
        role: "SUPER_ADMIN",
        status: "ACTIVE"
      });
      await admin.save();
      console.log("Successfully created Super Admin:", email);
    }
    
    mongoose.disconnect();
  } catch (error) {
    console.error("Error seeding DB:", error);
    process.exit(1);
  }
};

seedSuperAdmin();
