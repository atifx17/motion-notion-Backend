# Motion-Notion-Backend

This is the backend service for **DealYouNeed**, built with **Node.js, Express, MongoDB, and Cloudinary**.  
It provides REST APIs for managing landings/blogs with image upload support.

---

## 🛠️ Tech Stack

- **Node.js**  
- **Express.js**  
- **MongoDB + Mongoose**  
- **Cloudinary** (for image hosting)  
- **Multer** (for file uploads)  
- **Dotenv** (for env config)  

---


## 🚀 Features
- Create, Read, Update, Delete (CRUD) APIs for landings
- Image upload support with **Multer + Cloudinary**
- MongoDB as database
- Environment variable configuration using `dotenv`
- Modular route and controller structure

---

## 📁 Project Structure
```Backend/
│── routes/ # API routes & #Controller logic
│── models/ # Mongoose models
│── utils/ # Cloudinary, helper functions
│── .env # Environment variables (not pushed to GitHub)
│── index.js # Entry point
```

🔧 1. Clone the Repository
```bash
git clone https://github.com/your-username/motion-notion-Backend.git  
cd Backend
```
🖥️ 2. Setup Backend (Express API)
```bash
npm install
```
Create a .env file in the Backend folder:
```bash
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Start the backend server:
```bash
node index.js
```
Create a .env file in the client folder:

## 📌 API Endpoints
```bash
POST /api/landings → Create a new landing with form-data (payload JSON + images for upper, lower, blogImages) and upload images to Cloudinary.

GET /api/landings → Fetch all landings.

GET /api/landings/:blogId → Fetch a single landing by its blogId.

PUT /api/landings/:blogId → Update an existing landing (accepts JSON or form-data with optional new image uploads).

DELETE /api/landings/:blogId → Delete a specific landing by its blogId.

DELETE /api/landings?confirm=true → Delete all landings (requires confirmation flag).
```
## Sample Postman request
Post request
```
payload = {
  "blogId": "landing-0010",
  "blogHero": {
    "heading": "Welcome to My Blog",
    "heroBody": "Sharing insights about tools, productivity, and tech.",
    "primaryCtaText": "Get Started",
    "primaryCtaLink": "/get-started",
    "secondaryCtaText": "Learn More",
    "secondaryCtaLink": "/about",
    "upperCardIconLink": "https://example.com/icons/hero-top.svg",
    "lowerCardIconLink": "https://example.com/icons/hero-bottom.svg"
  },
  "toolsMentioned": {
    "sectionHeadline": "Tools I Use Daily",
    "tipBulbText": "Boost productivity with these tools!",
    "searchableTools": ["Notion", "Slack", "Motion"]
  },
  "stickyBanner": {
    "title": "Special Offer!",
    "benefits": ["Free trial for 30 days", "Cancel anytime", "Exclusive resources"]
  },
  "toolBlogs": [
    {
      "blogHeading": "How Notion Organizes My Life",
      "blogBody": "I use Notion to track tasks, notes, and projects.",
      "searchableTools": ["Notion"],
      "imageUrl": "https://example.com/images/notion.png"
    },
    {
      "blogHeading": "Why Slack Works for My Team",
      "blogBody": "Slack keeps communication smooth and fast.",
      "searchableTools": ["Slack"],
      "imageUrl": "https://example.com/images/slack.png"
    }
  ],
  "published": true,
  "updatedBy": "admin"
}
+ upper:imagefile
+lower:imagefile
+blogImages:imagefiles
```
## 🧑‍💻 Author
**[MD Atif Alam](https://www.linkedin.com/in/atifx17/)**  
Full Stack Developer | MERN | Cloud Computing Enthusiast  
[LinkedIn](https://www.linkedin.com/in/atifx17/) • [GitHub](https://github.com/atifx17)
