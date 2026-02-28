"use server";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validators";
import bcrypt from "bcryptjs";

export async function registerSchool(formData: {
  schoolName: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword: string;
}) {
  // Step 1: Validate all inputs
  const parsed = registerSchema.safeParse(formData);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0].message,
    };
  }

  const { schoolName, email, phone, password } = parsed.data;

  try {
    // Step 2: Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        success: false,
        error: "An account with this email already exists.",
      };
    }

    // Step 3: Hash the password — never store plain text
    const hashedPassword = await bcrypt.hash(password, 12);

    // Step 4: Create school + admin user in one transaction
    // If either fails, both are rolled back automatically
    await prisma.$transaction(async (tx) => {
      const school = await tx.school.create({
        data: {
          name: schoolName,
          email,
          phone,
          subscriptionStatus: "trial",
        },
      });

      await tx.user.create({
        data: {
          email,
          password: hashedPassword,
          role: "ADMIN",
          schoolId: school.id,
        },
      });
    });

    return {
      success: true,
      error: null,
    };

  } catch (error) {
    console.error("Registration error:", error);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}