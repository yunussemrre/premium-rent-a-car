import mongoose, { Schema, model, models } from "mongoose";

const CarSchema = new Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  mileage: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  fuelType: { type: String, default: "Dizel" }, // Benzin, Dizel, Elektrik
  transmission: { type: String, default: "Otomatik" }, // Manuel, Otomatik
  seats: { type: Number, default: 5 }, // Koltuk sayısı
  luggage: { type: Number, default: 2 }, // Bagaj kapasitesi
  description: { type: String, default: "Premium sürüş deneyimi için tasarlanmış konforlu bir araç." },
  imageUrl: { type: String },
  isAvailable: { type: Boolean, default: true },
  location: { type: String, default: "İstanbul Merkez" }, // Yeni alanımız
  rentedBy: { type: String, default: null },
});

const Car = models.Car || model("Car", CarSchema);
export default Car;