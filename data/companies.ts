export interface CompanySeed {
  id: string;
  name: string;
  sector: string;
  hq: string;
  hiringFocus: string[];
  interviewStyle: string;
}

export const COMPANIES_CATALOG: CompanySeed[] = [
  { id: "co-google", name: "Google", sector: "Cloud & AI", hq: "Bengaluru / Hyderabad", hiringFocus: ["DSA", "System Design", "Googleyness"], interviewStyle: "Algorithmic problem solving + clean code + scalability" },
  { id: "co-microsoft", name: "Microsoft", sector: "Enterprise & Cloud", hq: "Hyderabad / Bengaluru", hiringFocus: ["DSA", "OOP", "System Design"], interviewStyle: "Structured coding + architecture + behavioral ownership" },
  { id: "co-atlassian", name: "Atlassian", sector: "Developer Tools", hq: "Bengaluru / Remote", hiringFocus: ["Practical Coding", "System Design", "Values"], interviewStyle: "Modular real-world design without trick puzzles" },
  { id: "co-razorpay", name: "Razorpay", sector: "FinTech", hq: "Bengaluru", hiringFocus: ["Backend APIs", "Databases", "Reliability"], interviewStyle: "API design, concurrency, and payment edge cases" },
  { id: "co-amazon", name: "Amazon", sector: "Cloud & Commerce", hq: "Hyderabad / Bengaluru", hiringFocus: ["DSA", "Leadership Principles", "Low-Level Design"], interviewStyle: "LP STAR stories + medium/hard DSA" },
  { id: "co-flipkart", name: "Flipkart", sector: "E-Commerce", hq: "Bengaluru", hiringFocus: ["Machine Coding", "DSA", "LLD"], interviewStyle: "90-minute machine coding round + architecture" },
  { id: "co-swiggy", name: "Swiggy", sector: "Consumer Tech", hq: "Bengaluru", hiringFocus: ["Backend", "DSA", "Product Execution"], interviewStyle: "Real-time scale scenarios + clean code" },
  { id: "co-zoho", name: "Zoho", sector: "SaaS", hq: "Chennai", hiringFocus: ["Java/C++", "Problem Solving", "DBMS"], interviewStyle: "Multi-round hands-on coding & system logic" },
  { id: "co-postman", name: "Postman", sector: "API Platform", hq: "Bengaluru", hiringFocus: ["APIs", "JavaScript", "Systems"], interviewStyle: "API architecture + collaborative debugging" },
  { id: "co-cred", name: "CRED", sector: "FinTech", hq: "Bengaluru", hiringFocus: ["UI Polish", "Backend Scale", "Product Craft"], interviewStyle: "Craft-focused engineering & design depth" },
  { id: "co-uber", name: "Uber", sector: "Mobility & Distributed Systems", hq: "Hyderabad / Bengaluru", hiringFocus: ["DSA", "Distributed Systems", "Concurrency"], interviewStyle: "Graph/routing algorithms + high-scale architecture" },
  { id: "co-salesforce", name: "Salesforce", sector: "Enterprise SaaS", hq: "Hyderabad / Bengaluru", hiringFocus: ["Java", "Cloud", "OOP"], interviewStyle: "Core CS + clean object design" },
  { id: "co-servicenow", name: "ServiceNow", sector: "Enterprise Workflow", hq: "Hyderabad", hiringFocus: ["Java", "Web", "DSA"], interviewStyle: "Balanced DSA + full-stack implementation" },
  { id: "co-adobe", name: "Adobe", sector: "Creative & AI Cloud", hq: "Noida / Bengaluru", hiringFocus: ["DSA", "OS", "Frontend/AI"], interviewStyle: "Core CS fundamentals + applied problem solving" },
  { id: "co-nvidia", name: "NVIDIA", sector: "AI Compute", hq: "Hyderabad / Pune / Bengaluru", hiringFocus: ["Python", "C++", "ML Systems"], interviewStyle: "Systems performance + ML fundamentals" },
  { id: "co-sarvam", name: "Sarvam AI", sector: "Foundation AI", hq: "Bengaluru", hiringFocus: ["LLMs", "Python", "Evaluation"], interviewStyle: "Applied LLM engineering & fast prototyping" },
  { id: "co-krutrim", name: "Krutrim", sector: "AI Cloud", hq: "Bengaluru", hiringFocus: ["AI/ML", "Distributed Infra", "Python"], interviewStyle: "ML engineering + scalable serving" },
  { id: "co-phonepe", name: "PhonePe", sector: "FinTech", hq: "Bengaluru / Pune", hiringFocus: ["Java", "SQL", "Concurrency"], interviewStyle: "Transaction consistency + DSA" },
  { id: "co-browserstack", name: "BrowserStack", sector: "DevTools", hq: "Mumbai / Remote", hiringFocus: ["Testing", "JavaScript", "Cloud"], interviewStyle: "Browser infrastructure + debugging" },
  { id: "co-groww", name: "Groww", sector: "FinTech", hq: "Bengaluru", hiringFocus: ["React", "Java", "Product"], interviewStyle: "Clean frontend/backend execution" },
  { id: "co-zepto", name: "Zepto", sector: "Quick Commerce", hq: "Bengaluru / Mumbai", hiringFocus: ["Backend", "SQL", "Fast Execution"], interviewStyle: "High-ownership pragmatic coding" },
  { id: "co-freshworks", name: "Freshworks", sector: "SaaS", hq: "Chennai / Hyderabad", hiringFocus: ["Full Stack", "Ruby/Java", "APIs"], interviewStyle: "SaaS product engineering + fundamentals" },
];
