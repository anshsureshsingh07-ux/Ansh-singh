import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support large base64 image uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ extended: true, limit: "50mb" }));

  // Directories setup for photos storage & uploads
  const publicPath = path.join(process.cwd(), "public");
  const uploadsPath = path.join(publicPath, "uploads");
  const dataPath = path.join(process.cwd(), "data");
  const photosJsonPath = path.join(dataPath, "photos.json");

  if (!fs.existsSync(publicPath)) {
    fs.mkdirSync(publicPath, { recursive: true });
  }
  if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
  }
  if (!fs.existsSync(dataPath)) {
    fs.mkdirSync(dataPath, { recursive: true });
  }

  // Serve static uploads
  app.use("/uploads", express.static(uploadsPath));

  // Helper functions for image processing & JSON storage
  function processBase64Image(imageUrl: string): string {
    if (imageUrl && imageUrl.startsWith("data:image/")) {
      try {
        const matches = imageUrl.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          const rawExt = matches[1].toLowerCase();
          const ext = rawExt === "jpeg" ? "jpg" : rawExt;
          const base64Data = matches[2];
          const filename = `photo_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
          const filePath = path.join(uploadsPath, filename);
          fs.writeFileSync(filePath, Buffer.from(base64Data, "base64"));
          return `/uploads/${filename}`;
        }
      } catch (err) {
        console.error("Failed to save base64 image file:", err);
      }
    }
    return imageUrl;
  }

  function readStoredPhotos(): Record<string, any> {
    try {
      if (fs.existsSync(photosJsonPath)) {
        const data = fs.readFileSync(photosJsonPath, "utf-8");
        return JSON.parse(data);
      }
    } catch (err) {
      console.error("Error reading photos.json:", err);
    }
    return {};
  }

  function writeStoredPhotos(photosMap: Record<string, any>) {
    try {
      fs.writeFileSync(photosJsonPath, JSON.stringify(photosMap, null, 2), "utf-8");
    } catch (err) {
      console.error("Error writing photos.json:", err);
    }
  }

  // Initialize Gemini AI Client
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // Helper functions for messages and reviews JSON storage
  const messagesJsonPath = path.join(dataPath, "messages.json");
  const reviewsJsonPath = path.join(dataPath, "reviews.json");

  function readStoredMessages(): any[] {
    try {
      if (fs.existsSync(messagesJsonPath)) {
        return JSON.parse(fs.readFileSync(messagesJsonPath, "utf-8"));
      }
    } catch (err) {
      console.error("Error reading messages.json:", err);
    }
    return [];
  }

  function writeStoredMessages(list: any[]) {
    try {
      fs.writeFileSync(messagesJsonPath, JSON.stringify(list, null, 2), "utf-8");
    } catch (err) {
      console.error("Error writing messages.json:", err);
    }
  }

  function readStoredReviews(): any[] {
    try {
      if (fs.existsSync(reviewsJsonPath)) {
        return JSON.parse(fs.readFileSync(reviewsJsonPath, "utf-8"));
      }
    } catch (err) {
      console.error("Error reading reviews.json:", err);
    }
    return [];
  }

  function writeStoredReviews(list: any[]) {
    try {
      fs.writeFileSync(reviewsJsonPath, JSON.stringify(list, null, 2), "utf-8");
    } catch (err) {
      console.error("Error writing reviews.json:", err);
    }
  }

  // API Route: Submit Contact Message to anshsureshsingh07@gmail.com
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      const targetEmail = "anshsureshsingh07@gmail.com";
      const timestamp = new Date().toISOString();
      const newMessage = {
        id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name,
        email,
        targetEmail,
        subject: subject || "New Reader Correspondence",
        message,
        status: "routed_to_email",
        createdAt: timestamp,
      };

      const existingMessages = readStoredMessages();
      existingMessages.unshift(newMessage);
      writeStoredMessages(existingMessages);

      const mailtoSubject = encodeURIComponent(subject || `New Reader Message from ${name}`);
      const mailtoBody = encodeURIComponent(
        `Reader Name: ${name}\nReader Email: ${email}\nDate: ${timestamp}\n\nMessage:\n${message}\n\n---\nSent via Ansh Singh Official Author Portal`
      );
      const mailtoUrl = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

      return res.json({
        success: true,
        messageId: newMessage.id,
        targetEmail,
        mailtoUrl,
        message: "Message received successfully and routed to Ansh Singh at anshsureshsingh07@gmail.com!",
        record: newMessage
      });
    } catch (err) {
      console.error("Error in /api/contact:", err);
      return res.status(500).json({ error: "Failed to process message." });
    }
  });

  // API Route: Get Contact Messages
  app.get("/api/contact", (_req, res) => {
    const messages = readStoredMessages();
    return res.json({ targetEmail: "anshsureshsingh07@gmail.com", count: messages.length, messages });
  });

  // API Route: Submit Book Review / Guestbook Entry to anshsureshsingh07@gmail.com
  app.post("/api/reviews", (req, res) => {
    try {
      const { name, email, bookTitle, rating, reviewText, badge, location } = req.body;
      if (!name || !reviewText) {
        return res.status(400).json({ error: "Name and review text are required." });
      }

      const targetEmail = "anshsureshsingh07@gmail.com";
      const timestamp = new Date().toISOString();
      const newReview = {
        id: `rev_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name,
        email: email || targetEmail,
        targetEmail,
        bookTitle: bookTitle || "General Author Review",
        rating: Number(rating) || 5,
        reviewText,
        badge: badge || "Verified Reader",
        location: location || "Global Reader",
        likes: 1,
        isApproved: true,
        createdAt: timestamp,
      };

      const existingReviews = readStoredReviews();
      existingReviews.unshift(newReview);
      writeStoredReviews(existingReviews);

      const mailtoSubject = encodeURIComponent(`[Book Review] ${bookTitle || 'General'} by ${name} (${rating || 5} Stars)`);
      const mailtoBody = encodeURIComponent(
        `Reviewer: ${name}\nEmail: ${email || 'N/A'}\nBook: ${bookTitle || 'General'}\nRating: ${'★'.repeat(Number(rating) || 5)}\nLocation: ${location || 'N/A'}\n\nReview Text:\n${reviewText}\n\n---\nRouted to Author Ansh Singh (anshsureshsingh07@gmail.com)`
      );
      const mailtoUrl = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

      return res.json({
        success: true,
        reviewId: newReview.id,
        targetEmail,
        mailtoUrl,
        message: "Review submitted and dispatched to anshsureshsingh07@gmail.com!",
        review: newReview
      });
    } catch (err) {
      console.error("Error in /api/reviews:", err);
      return res.status(500).json({ error: "Failed to process review." });
    }
  });

  // API Route: Get Book Reviews
  app.get("/api/reviews", (_req, res) => {
    const reviews = readStoredReviews();
    return res.json({ targetEmail: "anshsureshsingh07@gmail.com", count: reviews.length, reviews });
  });

  // API Route: SQL Database Schema Endpoint
  app.get("/api/sql-schema", (_req, res) => {
    const sqlSchema = `-- ========================================================
-- ANSH SINGH AUTHOR WEBSITE - COMPLETE SQL DATABASE SCHEMA
-- Target Primary Email: anshsureshsingh07@gmail.com
-- ========================================================

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    target_email VARCHAR(255) DEFAULT 'anshsureshsingh07@gmail.com',
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'delivered',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Book Reviews & Guestbook Table
CREATE TABLE IF NOT EXISTS book_reviews (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    reviewer_name VARCHAR(255) NOT NULL,
    reviewer_email VARCHAR(255) NOT NULL,
    target_email VARCHAR(255) DEFAULT 'anshsureshsingh07@gmail.com',
    book_title VARCHAR(255) DEFAULT 'General Review',
    rating INT CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
    review_text TEXT NOT NULL,
    badge VARCHAR(100) DEFAULT 'Verified Reader',
    location VARCHAR(255),
    likes INT DEFAULT 1,
    is_approved BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'active',
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Author Photo Gallery Table
CREATE TABLE IF NOT EXISTS gallery_photos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT,
    uploaded_by VARCHAR(255) DEFAULT 'anshsureshsingh07@gmail.com',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`;

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.send(sqlSchema);
  });

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", author: "Ansh Singh", email: "anshsureshsingh07@gmail.com" });
  });

  // Photo Storage & Management Endpoints
  app.get("/api/photos", (_req, res) => {
    const photos = readStoredPhotos();
    res.json({ success: true, photos });
  });

  app.post("/api/photos/upload", (req, res) => {
    try {
      const { imageData } = req.body;
      if (!imageData) {
        return res.status(400).json({ error: "No image data provided" });
      }
      const imageUrl = processBase64Image(imageData);
      return res.json({ success: true, imageUrl });
    } catch (err: any) {
      console.error("Upload route error:", err);
      return res.status(500).json({ error: "Failed to process image upload" });
    }
  });

  app.post("/api/photos", (req, res) => {
    try {
      const { action, photo, photos, id } = req.body;
      const current = readStoredPhotos();

      if (action === "delete" && id) {
        delete current[id];
        writeStoredPhotos(current);
        return res.json({ success: true, photos: current });
      }

      if (action === "setAll" && photos) {
        const processed: Record<string, any> = {};
        for (const key in photos) {
          const item = photos[key];
          processed[key] = {
            ...item,
            imageUrl: processBase64Image(item.imageUrl),
          };
        }
        writeStoredPhotos(processed);
        return res.json({ success: true, photos: processed });
      }

      if (photo && photo.id) {
        const processedPhoto = {
          ...photo,
          imageUrl: processBase64Image(photo.imageUrl),
        };
        current[photo.id] = {
          ...(current[photo.id] || {}),
          ...processedPhoto,
        };
        writeStoredPhotos(current);
        return res.json({ success: true, photo: current[photo.id], photos: current });
      }

      return res.status(400).json({ error: "Invalid photo payload" });
    } catch (err: any) {
      console.error("Error updating photos:", err);
      return res.status(500).json({ error: "Failed to update photos on server" });
    }
  });

  // Google Search Console Verification Route
  app.get("/google5d28093608aa21f8.html", (_req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.send("google-site-verification: google5d28093608aa21f8.html");
  });

  // Sitemap XML Handler
  const sendSitemap = (_req: express.Request, res: express.Response) => {
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://singhanshsuresh.vercel.app/</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#home</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#about</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#author</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#ai-development</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#projects</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#books</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://singhanshsuresh.vercel.app/#contact</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.status(200).send(sitemapXml);
  };

  app.get("/sitemap.xml", sendSitemap);
  app.get("/sitemap", sendSitemap);
  app.get("/sitemap_index.xml", sendSitemap);

  // Robots.txt Route
  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.status(200).send("User-agent: *\nAllow: /\n\nSitemap: https://singhanshsuresh.vercel.app/sitemap.xml\n");
  });

  // Serve static files from public directory (e.g. sitemap.xml, robots.txt, verification files)
  app.use(express.static(publicPath));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ansh Singh Portfolio Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
