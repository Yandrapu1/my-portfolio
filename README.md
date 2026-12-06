# Yandrapu Pradeep — Full-Stack Developer Portfolio

Full-stack portfolio built with **React.js** (Vite, Tailwind CSS v4, Framer Motion, Lucide React) and **Node.js / Express.js**, featuring ReactBits-inspired interactive animations, bespoke visual artwork, an interactive architecture pipeline, and Nodemailer contact notifications.

## Project Structure

- `client/` — React.js frontend with Vite, Tailwind CSS & Framer Motion
- `server/` — Node.js Express REST API (`/api/health`, `/api/portfolio`, `/api/contact`) with JSON backup (`server/data/messages.json`) + **Nodemailer** email forwarding

## Enable Gmail Notifications (Nodemailer)

1. Copy `server/.env.example` to `server/.env`:
   ```bash
   cp server/.env.example server/.env
   ```
2. Generate a 16-character **Gmail App Password** from Google Account → Security → 2-Step Verification → App Passwords.
3. Set `SMTP_PASS` in `server/.env`:
   ```env
   SMTP_USER=yandrapupradeep@gmail.com
   SMTP_PASS=your_16_char_gmail_app_password
   MAIL_TO=yandrapupradeep@gmail.com
   ```

## Run Locally

```bash
npm run dev     # React (:5173) + Node.js API (:5050)
# or
npm start       # Serves built React bundle + Express API on http://localhost:5050
```
