import type { Connection } from "mongoose";
import dbConnect from "./mongodb";
import EnquiryModel from "@/models/Enquiry";

/**
 * Database layer for the enquiry form.
 *
 * Uses MongoDB (Mongoose) via MONGODB_URI only.
 */

export type DbMode = "mongodb";

/** Normalised enquiry payload understood by every driver. */
export interface EnquiryRecord {
  name: string;
  contactNo: string;
  email: string;
  organization: string;
  designation: string;
  serviceNeeded: string;
  message: string;
}

export interface SavedEnquiry {
  id: string;
  createdAt: string;
}

export interface DbDriver {
  mode: DbMode;
  insertEnquiry(record: EnquiryRecord): Promise<SavedEnquiry>;
  /** Marks the notification email status for a previously saved enquiry. */
  setEmailStatus(
    id: string,
    status: "pending" | "sent" | "failed",
    error?: string,
  ): Promise<void>;
}

let cachedMongodb: DbDriver | null = null;

/** True when the host should use the MySQL driver (Miles Web setup). */
export async function getDbDriver(): Promise<DbDriver> {
  // Always returns the MongoDB driver now.
  if (!cachedMongodb) {
    cachedMongodb = {
      mode: "mongodb",
      async insertEnquiry(record) {
        console.log("[insertEnquiry] Incoming record:", record);
        try {
          await dbConnect();
          console.log("[insertEnquiry] Connected to MongoDB");
        } catch (connErr) {
          console.error("[insertEnquiry] DB connection error:", connErr);
          throw connErr;
        }
        try {
          const saved = await EnquiryModel.create(record);
          console.log("[insertEnquiry] Saved record ID:", saved._id);
          return {
            id: String(saved._id),
            createdAt: saved.createdAt?.toISOString() ?? new Date().toISOString(),
          };
        } catch (saveErr) {
          console.error("[insertEnquiry] Error saving record to MongoDB:", saveErr);
          throw saveErr;
        }
      },
      async setEmailStatus(id, status, error) {
        await dbConnect();
        await EnquiryModel.findByIdAndUpdate(id, {
          emailStatus: status,
          emailError: error ?? "",
          ...(status === "sent" ? { emailedAt: new Date() } : {}),
        });
      },
    };
  }
  return cachedMongodb;
}
