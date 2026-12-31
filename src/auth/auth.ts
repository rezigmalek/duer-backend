import { betterAuth } from 'better-auth';
import { twoFactor } from 'better-auth/plugins';
import { Pool } from 'pg';
import nodemailer from 'nodemailer';
import 'dotenv/config';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const auth = betterAuth({
  appName: 'DUER',
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: pool,

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },

  plugins: [
    twoFactor({
      issuer: 'EGCTU-DUER',
      otpOptions: {
        period: 5,           
        digits: 6,
        allowedAttempts: 5,  
        storeOTP: 'hashed',  
        async sendOTP({ user, otp }) {
          await transporter.sendMail({
            from: '"Developer" <abdelbasset.hadfani@egctu.dz>',
            to: user.email,
            subject: 'Votre code de vérification DUER',
            text: `Votre code de connexion est : ${otp}\n\nCe code expire dans 5 minutes.`,
            html: `<p>Votre code de connexion est : <strong>${otp}</strong></p>
                   <p>Ce code expire dans 5 minutes.</p>`,
          });
        },
      },
    }),
  ],

  trustedOrigins: [process.env.FRONTEND_URL!],

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
});