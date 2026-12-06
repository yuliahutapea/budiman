import bcrypt from "bcrypt";
import { AppDataSource } from "../data-source";
import { Admin } from "../types/model/table/Admin"; // adjust path if needed

export async function initializeAdmin() {
  const adminRepository = AppDataSource.getRepository(Admin);

  // Skip if an admin already exists
  //   const existingAdmin = await adminRepository.findOne({
  //     where: {},
  //   });

  const existingAdmin = await adminRepository.findOne({
    where: {
      email: process.env.ADMIN_EMAIL || "admin@example.com",
    },
  });

  if (existingAdmin) {
    console.log("✓ Default admin already exists.");
    return;
  }

  if (existingAdmin) {
    console.log("✓ Admin already exists.");
    return;
  }

  const passwordHash = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "admin123",
    10,
  );

  const admin = adminRepository.create({
    fullname: process.env.ADMIN_NAME || "System Administrator",
    email: process.env.ADMIN_EMAIL || "admin@example.com",
    password: passwordHash,
    created_at: new Date(),
  });

  await adminRepository.save(admin);

  console.log("✓ Default admin created.");
}