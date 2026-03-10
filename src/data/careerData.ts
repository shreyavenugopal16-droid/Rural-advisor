export interface Career {
  id: string;
  name: string;
  overview: string;
  skills: string[];
  learningPath: string[];
  education: string[];
  salaryRange: string;
  demand: string;
  resources: { name: string; url: string; level: string }[];
}

export interface CareerVillage {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  position: [number, number, number];
  careers: Career[];
}

export const careerVillages: CareerVillage[] = [
  {
    id: "technology",
    name: "Technology Village",
    description: "Discover the digital world — from coding to cybersecurity",
    color: "#4DD0E1",
    icon: "💻",
    position: [-6, 0, -2],
    careers: [
      {
        id: "software-dev",
        name: "Software Developer",
        overview: "Build apps, websites, and software that people use every day. Solve real problems with code.",
        skills: ["Programming (Python, JavaScript)", "Problem Solving", "Database Management", "Version Control"],
        learningPath: ["Learn basics of coding", "Build small projects", "Internship", "Junior Developer", "Senior Developer"],
        education: ["BCA / B.Tech in CS", "Online bootcamps", "Self-taught with certificates"],
        salaryRange: "₹3-15 LPA (entry to mid)",
        demand: "Very High — growing 25% every year",
        resources: [
          { name: "freeCodeCamp", url: "https://freecodecamp.org", level: "Beginner" },
          { name: "Khan Academy Computing", url: "https://khanacademy.org/computing", level: "Beginner" },
          { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com", level: "Intermediate" },
        ],
      },
      {
        id: "data-analyst",
        name: "Data Analyst",
        overview: "Turn numbers into stories. Help businesses make smart decisions using data.",
        skills: ["Excel & Spreadsheets", "SQL", "Data Visualization", "Statistics"],
        learningPath: ["Learn Excel", "Learn SQL & databases", "Practice with real data", "Get certified", "Data Analyst role"],
        education: ["B.Sc in Statistics/Math", "Online data courses", "NSDC certifications"],
        salaryRange: "₹3-12 LPA",
        demand: "High — every company needs data analysts",
        resources: [
          { name: "Coursera Data Analytics", url: "https://coursera.org", level: "Beginner" },
          { name: "Google Data Analytics Certificate", url: "https://grow.google/certificates/data-analytics", level: "Intermediate" },
        ],
      },
      {
        id: "cybersecurity",
        name: "Cybersecurity Specialist",
        overview: "Protect systems and data from hackers. Be the digital guardian.",
        skills: ["Network Security", "Ethical Hacking", "Risk Assessment", "Security Tools"],
        learningPath: ["Learn networking basics", "Study security fundamentals", "Get CCNA/CEH certified", "Security Analyst"],
        education: ["B.Tech in IT/CS", "Cybersecurity certifications", "NSDC courses"],
        salaryRange: "₹4-18 LPA",
        demand: "Very High — critical shortage of professionals",
        resources: [
          { name: "Cybrary", url: "https://cybrary.it", level: "Beginner" },
          { name: "NPTEL Cybersecurity", url: "https://nptel.ac.in", level: "Intermediate" },
        ],
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare Village",
    description: "Heal and care for your community — from nursing to pharmacy",
    color: "#E57373",
    icon: "🏥",
    position: [6, 0, -2],
    careers: [
      {
        id: "nurse",
        name: "Nursing Professional",
        overview: "Care for patients, assist doctors, and make a direct impact on people's health.",
        skills: ["Patient Care", "Medical Knowledge", "Communication", "Emergency Response"],
        learningPath: ["Complete 12th (Science)", "GNM or B.Sc Nursing", "Clinical Training", "Hospital Placement"],
        education: ["GNM Diploma (3 years)", "B.Sc Nursing (4 years)", "ANM for basic care"],
        salaryRange: "₹2.5-8 LPA",
        demand: "Very High — India needs 2 million more nurses",
        resources: [
          { name: "IGNOU Nursing Programs", url: "https://ignou.ac.in", level: "Beginner" },
          { name: "Skill India Healthcare", url: "https://skillindia.gov.in", level: "Intermediate" },
        ],
      },
      {
        id: "lab-tech",
        name: "Medical Lab Technician",
        overview: "Run medical tests that help doctors diagnose diseases accurately.",
        skills: ["Lab Equipment", "Sample Analysis", "Report Writing", "Safety Protocols"],
        learningPath: ["12th Science", "DMLT diploma", "Lab internship", "Hospital lab placement"],
        education: ["DMLT (2 years)", "B.Sc MLT (3 years)"],
        salaryRange: "₹2-6 LPA",
        demand: "High — growing with healthcare expansion",
        resources: [
          { name: "NSDC Healthcare Courses", url: "https://nsdcindia.org", level: "Beginner" },
        ],
      },
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture Village",
    description: "Modern farming with technology — grow more, grow smarter",
    color: "#81C784",
    icon: "🌾",
    position: [0, 0, -8],
    careers: [
      {
        id: "smart-farming",
        name: "Smart Farming Specialist",
        overview: "Use technology like sensors, drones, and data to grow better crops with less effort.",
        skills: ["IoT Sensors", "Drone Operation", "Soil Analysis", "Data Monitoring"],
        learningPath: ["Learn about modern farming", "IoT basics", "Drone pilot training", "Smart farm management"],
        education: ["B.Sc Agriculture", "ICAR courses", "NSDC agri-tech programs"],
        salaryRange: "₹3-10 LPA",
        demand: "Growing — government pushing digital agriculture",
        resources: [
          { name: "ICAR E-courses", url: "https://icar.org.in", level: "Beginner" },
          { name: "Digital Green", url: "https://digitalgreen.org", level: "Beginner" },
        ],
      },
      {
        id: "organic-farming",
        name: "Organic Farmer",
        overview: "Grow chemical-free food that's healthier and sells at premium prices.",
        skills: ["Composting", "Natural Pest Control", "Crop Rotation", "Organic Certification"],
        learningPath: ["Study organic methods", "Start small plot", "Get organic certification", "Scale up"],
        education: ["Agricultural diploma", "NPOF training", "Self-learning"],
        salaryRange: "₹2-8 LPA (varies with farm size)",
        demand: "High — organic food market growing 25% yearly",
        resources: [
          { name: "National Programme for Organic Production", url: "https://apeda.gov.in", level: "Beginner" },
        ],
      },
    ],
  },
  {
    id: "skilled-trades",
    name: "Skilled Trades Village",
    description: "Master a craft — electricians, mechanics, and more",
    color: "#FFB74D",
    icon: "🔧",
    position: [-4, 0, -6],
    careers: [
      {
        id: "electrician",
        name: "Electrician",
        overview: "Wire homes, fix electrical systems, and power the community. Always in demand.",
        skills: ["Wiring", "Circuit Reading", "Safety Protocols", "Solar Installation"],
        learningPath: ["ITI course", "Apprenticeship", "Licensed Electrician", "Contractor"],
        education: ["ITI Electrician (2 years)", "NSDC short courses"],
        salaryRange: "₹2-6 LPA (or self-employed)",
        demand: "Very High — essential service everywhere",
        resources: [
          { name: "ITI Online Resources", url: "https://ncvtmis.gov.in", level: "Beginner" },
          { name: "Skill India Electrician", url: "https://skillindia.gov.in", level: "Beginner" },
        ],
      },
      {
        id: "solar-tech",
        name: "Solar Technician",
        overview: "Install and maintain solar panels. Help India go green while earning well.",
        skills: ["Solar Panel Installation", "Inverter Setup", "Maintenance", "Basic Electrical"],
        learningPath: ["Basic electrical training", "Solar installation course", "Field practice", "Certified technician"],
        education: ["ITI + Solar certification", "NSDC Solar courses", "Suryamitra program"],
        salaryRange: "₹2.5-7 LPA",
        demand: "Very High — India's solar capacity growing rapidly",
        resources: [
          { name: "Suryamitra Skill Development", url: "https://nise.res.in", level: "Beginner" },
        ],
      },
    ],
  },
  {
    id: "business",
    name: "Business Village",
    description: "Start your own venture — from small shops to startups",
    color: "#CE93D8",
    icon: "🏪",
    position: [4, 0, -6],
    careers: [
      {
        id: "entrepreneur",
        name: "Small Business Owner",
        overview: "Start and run your own business. Be your own boss and create jobs for others.",
        skills: ["Business Planning", "Financial Management", "Marketing", "Customer Service"],
        learningPath: ["Learn business basics", "Create a business plan", "Get micro-loan", "Start small", "Scale up"],
        education: ["No formal requirement", "MUDRA loan training", "NSDC entrepreneurship courses"],
        salaryRange: "Varies widely — ₹1-20+ LPA",
        demand: "Always — India needs more entrepreneurs",
        resources: [
          { name: "MUDRA Loan Scheme", url: "https://mudra.org.in", level: "Beginner" },
          { name: "Startup India", url: "https://startupindia.gov.in", level: "Intermediate" },
        ],
      },
      {
        id: "digital-marketing",
        name: "Digital Marketer",
        overview: "Help businesses grow online using social media, ads, and content.",
        skills: ["Social Media", "SEO", "Content Creation", "Ad Campaigns"],
        learningPath: ["Learn social media basics", "SEO & content", "Run small campaigns", "Freelance or agency"],
        education: ["Online certifications", "Google Digital Garage", "Self-learning"],
        salaryRange: "₹2-10 LPA",
        demand: "High — every business needs online presence",
        resources: [
          { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com", level: "Beginner" },
          { name: "HubSpot Academy", url: "https://academy.hubspot.com", level: "Intermediate" },
        ],
      },
    ],
  },
];
