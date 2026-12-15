import {
  BrainCircuit,
  BriefcaseBusiness,
  FileSearch,
  FileUp,
  Gauge,
  Lightbulb,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  UserRoundSearch,
} from "lucide-react";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Workflow", href: "#workflow" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
  { label: "Tech", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "94%", label: "Skill detection precision" },
  { value: "30+", label: "NLP checkpoints automated" },
  { value: "4x", label: "Faster shortlist screening" },
];

export const workflowSteps = [
  {
    title: "Upload Resume",
    description: "Candidates drag and drop PDF resumes for instant parsing and structured skill extraction.",
    icon: FileUp,
  },
  {
    title: "Upload Job Description",
    description: "The system reads the target role, responsibilities, and required competencies from the JD.",
    icon: BriefcaseBusiness,
  },
  {
    title: "NLP & Skill Extraction",
    description: "Text cleaning, lemmatization, keyword mapping, and TF-IDF pipelines isolate the most relevant skills.",
    icon: BrainCircuit,
  },
  {
    title: "Match Score & Recommendations",
    description: "Similarity scoring and recommendation logic surface gaps, strengths, and next-step guidance.",
    icon: Gauge,
  },
];

export const featureCards = [
  { title: "Automatic skill extraction", icon: ScanSearch },
  { title: "Resume parsing", icon: FileSearch },
  { title: "Job description analysis", icon: BriefcaseBusiness },
  { title: "Skill gap identification", icon: Sparkles },
  { title: "Match score calculation", icon: Gauge },
  { title: "Personalized recommendations", icon: Lightbulb },
  { title: "PDF upload support", icon: ShieldCheck },
  { title: "Career guidance support", icon: UserRoundSearch },
];

export const nlpFlow = [
  "Text Collection",
  "Cleaning",
  "Tokenization",
  "Stop-word Removal",
  "Lemmatization",
  "Skill Extraction",
  "TF-IDF",
  "Similarity Matching",
];

export const mlHighlights = [
  {
    title: "TF-IDF Vectorization",
    description: "Converts resume and job description text into weighted vectors that prioritize meaningful domain-specific terms.",
    progress: 92,
  },
  {
    title: "Cosine Similarity",
    description: "Measures how closely the candidate profile aligns with target role requirements in multidimensional feature space.",
    progress: 84,
  },
  {
    title: "Ranking & Classification",
    description: "Groups top matches, detects missing skill clusters, and supports candidate fit classification for faster review.",
    progress: 79,
  },
  {
    title: "Recommendation Generation",
    description: "Maps gaps to personalized action items, prioritized skill upgrades, and role-specific learning suggestions.",
    progress: 88,
  },
];

export const stateMachine = [
  "Start",
  "Upload Resume",
  "Upload JD",
  "Preprocess",
  "Extract Skills",
  "Compare",
  "Calculate Score",
  "Generate Recommendations",
  "Display Result",
  "End",
];

export const demoResult = {
  score: 78,
  matchedSkills: ["Python", "Machine Learning", "NLP", "Scikit-learn", "Data Analysis", "Pandas"],
  missingSkills: ["Docker", "AWS", "MLOps", "REST APIs"],
  recommendedSkills: ["Model deployment", "Cloud fundamentals", "Versioned pipelines", "Portfolio case studies"],
  bars: [
    { label: "Core skills match", value: 82 },
    { label: "Experience alignment", value: 74 },
    { label: "Keyword coverage", value: 79 },
    { label: "Recommendation confidence", value: 88 },
  ],
};

export const technologies = [
  "Python",
  "Scikit-learn",
  "NLP",
  "TF-IDF",
  "React",
  "Tailwind CSS",
  "Framer Motion",
];

export const benefits = [
  "Helps students align academic projects with industry hiring needs.",
  "Helps job seekers identify missing skills before applying.",
  "Helps recruiters screen candidates faster with consistent scoring.",
  "Improves employability through actionable resume enhancement guidance.",
  "Saves screening time with automated parsing and comparison workflows.",
];

export const gallery = [
  {
    title: "Resume Upload Console",
    description: "Candidate intake screen with drag-and-drop PDF handling and parsing status.",
    image: "/gallery-upload.svg",
  },
  {
    title: "Skill Comparison Dashboard",
    description: "Visual breakdown of matched skills, missing skills, and similarity trends.",
    image: "/gallery-dashboard.svg",
  },
  {
    title: "Recommendation Workspace",
    description: "Actionable learning paths, skill priorities, and candidate improvement insights.",
    image: "/gallery-recommendation.svg",
  },
];

export const contacts = [
  { label: "Email", value: "mohammedmoin.dev@gmail.com", href: "mailto:mohammedmoin.dev@gmail.com" },
  { label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { label: "LinkedIn", value: "linkedin.com/in/mohammedmoin", href: "https://linkedin.com/in/mohammedmoin" },
  { label: "GitHub", value: "github.com/mohammedmoin", href: "https://github.com/mohammedmoin" },
];
