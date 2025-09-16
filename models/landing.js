import mongoose from "mongoose";
const { Schema } = mongoose;

// Section 1 Blog Hero Section
const BlogHeroSchema = new Schema({
  heading: { type: String, required: true },
  heroBody: { type: String, default: "" },
  primaryCtaText: { type: String, default: "" },
  primaryCtaLink: { type: String, default: "" },
  secondaryCtaText: { type: String, default: "" },
  secondaryCtaLink: { type: String, default: "" },
  upperCardIconLink: { type: String, default: "" },
  lowerCardIconLink: { type: String, default: "" },
}, { _id: false });

// Section 2 Tools Mentioned
const ToolsMentionedSchema = new Schema({
  sectionHeadline: { type: String, default: "" },
  tipBulbText: { type: String, default: "" },
  searchableTools: { type: [String], default: [] }, 
}, { _id: false });

// Section 3 Sticky Banner Offer Car5d
const StickyBannerSchema = new Schema({
  title: { type: String, default: "" },
  benefits: { type: [String], default: [] },
}, { _id: false });

// Tool Blog Cards
const ToolBlogSchema = new Schema({
  blogHeading: { type: String, required: true },
  blogBody: { type: String, default: "" },
  searchableTools: { type: [String], default: [] }, 
  imageUrl: { type: String, default: "" }, 
}, { _id: false });

//Main
const LandingSchema = new Schema({
  blogId: { type: String, required: true, unique: true },
  blogHero: BlogHeroSchema,
  toolsMentioned: ToolsMentionedSchema,
  stickyBanner: StickyBannerSchema,
  toolBlogs: { type: [ToolBlogSchema], default: [] },
  published: { type: Boolean, default: false },
  updatedBy: { type: String, default: null }
}, { timestamps: true });

export default mongoose.model("Landing", LandingSchema);
