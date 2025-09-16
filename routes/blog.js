import express from "express";
import multer from "multer";
import {uploadBufferToCloudinary} from "../utils/helper.js"
import Landing from "../models/landing.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });


// post multipart {payload(form data),upper(imagefile),lower(imagefile),[blogImages(imagefile)]}
router.post(
  "/",
  upload.fields([
    { name: "upper", maxCount: 1 },
    { name: "lower", maxCount: 1 },
    { name: "blogImages", maxCount: 10 }
  ]),
  async (req, res) => {
    try {
      
      if (!req.body.payload) return res.status(400).json({ error: "payload missing" });
      let payload;
      try {
        payload = JSON.parse(req.body.payload);
      } catch (err) {
        return res.status(400).json({ error: "Invalid JSON in payload" });
      }

      
      if (req.files && req.files.upper && req.files.upper[0]) {
        const file = req.files.upper[0];
        const result = await uploadBufferToCloudinary(file.buffer, "hero-icons");
        payload.blogHero = payload.blogHero || {};
        payload.blogHero.upperCardIconLink = result.secure_url;
      }

      
      if (req.files && req.files.lower && req.files.lower[0]) {
        const file = req.files.lower[0];
        const result = await uploadBufferToCloudinary(file.buffer, "hero-icons");
        payload.blogHero = payload.blogHero || {};
        payload.blogHero.lowerCardIconLink = result.secure_url;
      }

     
      if (req.files && req.files.blogImages && req.files.blogImages.length > 0) {
        const imageFiles = req.files.blogImages;
        const uploadPromises = imageFiles.map((f) =>
          uploadBufferToCloudinary(f.buffer, "blog-images")
        );
        const results = await Promise.all(uploadPromises);
        const urls = results.map(r => r.secure_url);

        payload.toolBlogs = payload.toolBlogs || [];
        for (let i = 0; i < urls.length; i++) {
          if (!payload.toolBlogs[i]) payload.toolBlogs[i] = {};
          payload.toolBlogs[i].imageUrl = urls[i];
        }
      }

      
      if (!payload.blogId) return res.status(400).json({ error: "blogId required" });
      if (!payload.blogHero || !payload.blogHero.heading)
        return res.status(400).json({ error: "blogHero.heading required" });

      //save to db
      const doc = new Landing(payload);
      await doc.save();

      return res.status(201).json(doc);
    } catch (err) {
      console.error("POST /api/landings error:", err);
      return res.status(500).json({ error: "Server error" });
    }
  }
);

//get all blog
router.get("/", async (req, res) => {
  try {
    const docs = await Landing.find().sort({ createdAt: -1 });
    return res.json(docs);
  } catch (err) {
    console.error("GET /api/landings error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

//get blog by id
router.get("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const doc = await Landing.findOne({ blogId });
    if (!doc) return res.status(404).json({ error: "Not found" });
    return res.json(doc);
  } catch (err) {
    console.error("GET /api/landings/:blogId error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});


//delete blog by id
router.delete("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const deleted = await Landing.findOneAndDelete({ blogId });
    if (!deleted) return res.status(404).json({ error: "Not found" });
    return res.json({ message: "Deleted", blogId });
  } catch (err) {
    console.error("DELETE /api/landings/:blogId error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// delete all blog (query confirm="true")
router.delete("/", async (req, res) => {
  try {
    
    if (req.query.confirm !== "true") {
      return res.status(400).json({ error: "To delete all, send ?confirm=true" });
    }

    const result = await Landing.deleteMany({});
    return res.json({ message: "All documents deleted", deletedCount: result.deletedCount });
  } catch (err) {
    console.error("DELETE /api/landings error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

//update route by blogId
router.put(
  "/:blogId",
  upload.fields([
    { name: "upper", maxCount: 1 },
    { name: "lower", maxCount: 1 },
    { name: "blogImages", maxCount: 10 }
  ]),
  async (req, res) => {
    try {
      const { blogId } = req.params;
      const existing = await Landing.findOne({ blogId });
      if (!existing) return res.status(404).json({ error: "Not found" });

      let payload = null;

      if (req.body && req.body.payload) {
        try {
          payload = JSON.parse(req.body.payload);
        } catch (err) {
          return res.status(400).json({ error: "Invalid JSON in payload" });
        }
      }

      if (!payload && req.body && Object.keys(req.body).length > 0) {
        payload = {};
        if (req.body.blogHero) {
          try { payload.blogHero = JSON.parse(req.body.blogHero); }
          catch { payload.blogHero = { heading: req.body.blogHero }; }
        }
        if (req.body.toolsMentioned) {
          try { payload.toolsMentioned = JSON.parse(req.body.toolsMentioned); }
          catch { payload.toolsMentioned = { sectionHeadline: req.body.toolsMentioned }; }
        }
        if (req.body.toolBlogs) {
          try { payload.toolBlogs = JSON.parse(req.body.toolBlogs); }
          catch { payload.toolBlogs = []; }
        }
        if (req.body.published !== undefined) payload.published = req.body.published === "true";
        if (req.body.updatedBy) payload.updatedBy = req.body.updatedBy;
      }

      
      if (!payload && req.is("application/json") && req.body && Object.keys(req.body).length) {
        payload = req.body;
      }

      if (!payload) payload = {};

      
      // Upload upper
      if (req.files && req.files.upper && req.files.upper[0]) {
        const result = await uploadBufferToCloudinary(req.files.upper[0].buffer, "hero-icons");
        payload.blogHero = payload.blogHero || {};
        payload.blogHero.upperCardIconLink = result.secure_url;
      }

      // Upload lower
      if (req.files && req.files.lower && req.files.lower[0]) {
        const result = await uploadBufferToCloudinary(req.files.lower[0].buffer, "hero-icons");
        payload.blogHero = payload.blogHero || {};
        payload.blogHero.lowerCardIconLink = result.secure_url;
      }

      // Upload blogImages
      if (req.files && req.files.blogImages && req.files.blogImages.length > 0) {
        const imageFiles = req.files.blogImages;
        const results = await Promise.all(imageFiles.map(f => uploadBufferToCloudinary(f.buffer, "blog-images")));
        const urls = results.map(r => r.secure_url);

        
        if (!payload.toolBlogs || payload.toolBlogs.length === 0) {
          payload.toolBlogs = existing.toolBlogs ? existing.toolBlogs.map(tb => ({ ...tb.toObject ? tb.toObject() : tb })) : [];
        }

        const maxAttach = Math.min(urls.length, payload.toolBlogs.length);
        for (let i = 0; i < maxAttach; i++) {
          if (!payload.toolBlogs[i]) payload.toolBlogs[i] = {};
          payload.toolBlogs[i].imageUrl = urls[i];
        }

        if (urls.length > payload.toolBlogs.length) {
          return res.status(400).json({
            error: "Too many blogImages uploaded for provided toolBlogs",
            message: "Ensure your toolBlogs array has an entry for each blog image (matching order)."
          });
        }
      }

      // Merge payload into existing document
      const updatableFields = ["blogHero", "toolsMentioned", "stickyBanner", "toolBlogs", "published", "updatedBy"];
      updatableFields.forEach((key) => {
        if (payload[key] !== undefined) {
          existing[key] = payload[key];
        }
      });

    
      const missingHeadings = [];
      (existing.toolBlogs || []).forEach((tb, idx) => {
        if (!tb || !tb.blogHeading || String(tb.blogHeading).trim() === "") missingHeadings.push(idx);
      });
      if (missingHeadings.length > 0) {
        return res.status(400).json({
          error: "Some toolBlogs items are missing required fields",
          missing: missingHeadings
        });
      }

      // Save
      await existing.save();
      return res.json({ message: "Updated", doc: existing });
    } catch (err) {
      console.error("PUT /api/landings/:blogId error:", err);
      if (err.name === "ValidationError") {
        const details = Object.keys(err.errors).reduce((acc, key) => {
          acc[key] = err.errors[key].message;
          return acc;
        }, {});
        return res.status(400).json({ error: "Validation failed", details });
      }
      return res.status(500).json({ error: "Server error" });
    }
  }
);


export default router;
