import dotenv from "dotenv";

dotenv.config();

const required = ["DATABASE_URL", "JWT_SECRET"] as const;

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
}

export const env = {
  port: Number(process.env.PORT ?? 5000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  uploadDir: process.env.UPLOAD_DIR ?? "uploads",
  appBaseUrl: process.env.APP_BASE_URL ?? "http://localhost:5000",
  smtpHost: process.env.SMTP_HOST ?? "",
  smtpPort: Number(process.env.SMTP_PORT ?? 587),
  smtpUser: process.env.SMTP_USER ?? "",
  smtpPass: process.env.SMTP_PASS ?? "",
  averageWorkoutMinutes: Number(process.env.GYM_AVERAGE_WORKOUT_MINUTES ?? 90),
  plannedVisitCheckInWindowMinutes: Number(process.env.PLANNED_VISIT_CHECKIN_WINDOW_MINUTES ?? 30),
  crowdThresholds: {
    lowMax: Number(process.env.CROWD_LOW_MAX ?? 15),
    mediumMax: Number(process.env.CROWD_MEDIUM_MAX ?? 35),
    busyMax: Number(process.env.CROWD_BUSY_MAX ?? 60)
  }
};
