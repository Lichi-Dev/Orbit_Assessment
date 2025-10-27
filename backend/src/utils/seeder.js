const dotenv = require("dotenv");
const mongoose = require("mongoose");
const Scholarship = require("../models/Scholarship");

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

const scholarships = [
  {
    title: "McDonald's HACER National Scholarship",
    organization: "McDonald's Corporation (HACER Fund)",
    website_url: "https://www.mcdonalds.com/us/en-us/community/hacer.html",
    description:
      "National scholarships for outstanding Hispanic/Latino high school seniors. Up to 30 recipients are selected annually. HACER stands for Hispanic American Commitment to Education Rewards. Recipients are chosen on academic merit, leadership, and community involvement. There are three award tiers: Tier 1 up to $100,000, Tier 2 $10,000–$20,000, Tier 3 $5,000.",
    amount_awarded: 100000,
    gpa_requirement: 3.0,
    location: "United States",
    basis: "Merit and Need",
    category: "Scholarship",
  },
  {
    title: "Merit-Based Scholarship for STEM Students",
    organization: "National STEM Foundation",
    website_url: "https://example.com/stem-foundation",
    description:
      "Awarded to students pursuing degrees in Science, Technology, Engineering, or Mathematics with exceptional academic performance.",
    amount_awarded: 5000,
    gpa_requirement: 3.5,
    location: "United States",
    basis: "Merit-Based",
    category: "Scholarship",
  },
  {
    title: "First-Generation College Student Grant",
    organization: "Higher Education Access Fund",
    website_url: "https://example.com/heaf",
    description:
      "Supporting first-generation college students with demonstrated financial need.",
    amount_awarded: 3000,
    gpa_requirement: 2.8,
    location: "United States",
    basis: "Need-Based",
    category: "Grant",
  },
  {
    title: "International Student Excellence Award",
    organization: "Global Education Initiative",
    website_url: "https://example.com/global-ed",
    description:
      "Recognizing outstanding international students with strong academic records.",
    amount_awarded: 4000,
    gpa_requirement: 3.7,
    location: "Canada",
    basis: "Merit-Based",
    category: "Scholarship",
  },
  {
    title: "Women in Computer Science Scholarship",
    organization: "Tech Diversity Foundation",
    website_url: "https://example.com/tech-diversity",
    description:
      "Encouraging women to pursue careers in computer science and related fields.",
    amount_awarded: 6000,
    gpa_requirement: 3.2,
    location: "Canada",
    basis: "Field-Specific",
    category: "Scholarship",
  },
  {
    title: "Engineering Innovation Grant",
    organization: "Engineering Excellence Society",
    website_url: "https://example.com/engineering-society",
    description:
      "Supporting students in engineering programs with innovative projects.",
    amount_awarded: 5500,
    gpa_requirement: 3.4,
    location: "United Kingdom",
    basis: "Merit-Based",
    category: "Grant",
  },
  {
    title: "Academic Excellence Fellowship",
    organization: "International Education Board",
    website_url: "https://example.com/ieb-fellowship",
    description:
      "Prestigious fellowship for graduate students demonstrating exceptional academic achievements and research potential.",
    amount_awarded: 25000,
    gpa_requirement: 3.8,
    location: "Australia",
    basis: "Merit-Based",
    category: "Fellowship",
  },
  {
    title: "Need-Based Financial Assistance Grant",
    organization: "Humanitarian Education Fund",
    website_url: "https://example.com/hef-grant",
    description:
      "Providing financial assistance to students from low-income backgrounds to pursue higher education.",
    amount_awarded: 8000,
    gpa_requirement: 2.5,
    location: "India",
    basis: "Need-Based",
    category: "Grant",
  },
  {
    title: "Athletic Excellence Scholarship",
    organization: "Sports Education Foundation",
    website_url: "https://example.com/sports-foundation",
    description:
      "Supporting exceptional student-athletes who demonstrate both athletic prowess and academic commitment.",
    amount_awarded: 12000,
    gpa_requirement: 3.0,
    location: "Germany",
    basis: "Athletic",
    category: "Scholarship",
  },
  {
    title: "Research Excellence Fellowship",
    organization: "Global Research Institute",
    website_url: "https://example.com/research-institute",
    description:
      "For graduate students conducting innovative research in STEM fields with significant academic potential.",
    amount_awarded: 30000,
    gpa_requirement: 3.6,
    location: "Switzerland",
    basis: "Field-Specific",
    category: "Fellowship",
  },
  {
    title: "Community Service Merit Scholarship",
    organization: "Civic Engagement Fund",
    website_url: "https://example.com/civic-fund",
    description:
      "Recognizing students who have made significant contributions to their communities through volunteer work and leadership.",
    amount_awarded: 7500,
    gpa_requirement: 3.3,
    location: "Singapore",
    basis: "Merit-Based",
    category: "Scholarship",
  },
  {
    title: "Underrepresented Minority Grant",
    organization: "Diversity in Education Initiative",
    website_url: "https://example.com/diversity-initiative",
    description:
      "Supporting students from underrepresented backgrounds in pursuing their educational goals and contributing to diverse perspectives.",
    amount_awarded: 15000,
    gpa_requirement: 2.7,
    location: "Brazil",
    basis: "Need-Based",
    category: "Grant",
  },
];

const seedDB = async () => {
  try {
    await connectDB();

    console.log("Dropping existing scholarships...");
    await Scholarship.deleteMany();

    console.log("Seeding scholarships...");
    await Scholarship.insertMany(scholarships);

    console.log("Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedDB();
