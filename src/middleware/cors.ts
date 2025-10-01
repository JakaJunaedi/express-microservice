import cors from "cors";

// Config CORS
export const corsOptions = {
  origin: "*", // ganti dengan domain frontend kamu
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // jika pakai cookie
};

export const corsMiddleware = cors(corsOptions);
