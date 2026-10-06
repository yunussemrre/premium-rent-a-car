import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

export default async function dbConnect() {
  if (mongoose.connection.readyState >= 1) return;

  try {
    console.log("⏳ BAĞLANTI DENENİYOR...");
    // 5 saniye içinde bağlanamazsa hata ver, sistemi bekletme
    await mongoose.connect(MONGODB_URI as string, {
      serverSelectionTimeoutMS: 5000, 
    });
    console.log("✅ BAĞLANTI BAŞARILI!");
  } catch (error: any) {
    console.log("❌ BAĞLANTI HATASI:", error.message);
  }
}