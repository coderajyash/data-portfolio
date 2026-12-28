// ---------------------------------------------------------------------------
// All site content lives here. Edit text in this file; components only render it.
// ---------------------------------------------------------------------------

export const PROFILE = {
  name: "Yash Raj Singh",
  role: "Data & Analytics Engineer",
  availability: "Open to work in the Netherlands & India (no sponsorship required)",
  github: "https://github.com/coderajyash",
  linkedin: "https://www.linkedin.com/in/yashrajsingh15",
  // Served from /public. Replace the PDF there to update it.
  resume: "/Yash-Raj-Singh-Resume.pdf",
};

// Labels under the animated data streams on the opening screen (first and last show on phones)
export const ABOUT_STAGES = ["Messy sources", "Ingest", "Clean", "Model", "Trusted insight"];

export const ABOUT = [
  "I like the moment when messy data starts to make sense. I'm a data and analytics engineer in Amsterdam, and I build the pipelines and data models that get it there, using Python, SQL, PySpark and Databricks.",
  "At IndiaMART, a B2B marketplace with 100M+ quarterly visits, I used Python to collect 500,000+ bilingual records for the search models, worked on a cache that cut search latency by about 40%, and built a self-service tool that saved 4 teams about 10 hours of manual work a week. Since then I've traced member churn at Gold's Gym UK and audited 150+ AI-generated data analysis and engineering deliverables at Outlier AI and Mercor.",
  "The project I'd show you first starts with a simple question: what makes electricity cheap or expensive in the Netherlands? I built a daily Databricks pipeline to find out, and power at 19:00 turned out to cost about three times as much as at 13:00. When the Databricks job stopped being triggered for a month without raising an error, I added monitoring that catches it. I've also built a RAG app that answers questions about long PDFs while every file stays on your own machine. Both are below, with the code on GitHub.",
];

export const ABOUT_FACTS = [
  { label: "Focus", value: "Data & analytics engineering" },
  { label: "Core stack", value: "Python · SQL · Databricks · PySpark" },
  { label: "Location", value: "Amsterdam, Netherlands" },
  { label: "Education", value: "MSc Computer Science (Merit), QMUL" },
];

// Toolkit, grouped the way data hiring managers scan for it.
// Seven groups fill the desktop grid exactly (the featured one is double width).
export const SKILL_GROUPS = [
  {
    title: "Data engineering",
    blurb: "Batch pipelines on Spark with a bronze, silver and gold layout.",
    featured: true,
    skills: [
      "Azure Databricks",
      "PySpark",
      "Spark SQL",
      "Delta Lake",
      "Medallion architecture",
      "ETL / ELT",
      "Incremental loading (Delta MERGE)",
      "Lakeflow Jobs",
      "Unity Catalog",
    ],
  },
  {
    title: "Analytics engineering & BI",
    blurb: "Modelling data people can query and trust.",
    skills: [
      "Star schema modelling",
      "Fact & dimension tables",
      "SQL transformations",
      "Databricks SQL",
      "Power BI",
      "Excel",
      "Google Analytics",
    ],
  },
  {
    title: "Data quality & CI",
    blurb: "Scheduled, tested, version-controlled.",
    skills: [
      "SQL data tests",
      "API response validation",
      "Pipeline monitoring",
      "Automated backfill",
      "Job failure alerts",
      "Kibana",
      "pytest",
      "Ruff",
      "GitHub Actions",
      "Git",
    ],
  },
  {
    title: "Programming & integration",
    blurb: "Collecting, cleaning and reshaping data.",
    skills: [
      "Python",
      "SQL (CTEs, window functions)",
      "Pandas",
      "NumPy",
      "REST APIs",
      "BeautifulSoup",
      "Selenium",
      "Schema mapping",
    ],
  },
  {
    title: "Generative AI & LLMs",
    blurb: "Local RAG, LLM evaluation and AI-assisted coding.",
    skills: [
      "RAG",
      "LangChain",
      "Qdrant",
      "Hugging Face",
      "Semantic search",
      "Ollama",
      "LLM evaluation",
      "RLHF",
      "Claude Code",
    ],
  },
  {
    title: "Machine learning & NLP",
    blurb: "From training data to evaluated models.",
    skills: ["scikit-learn", "PyTorch", "spaCy (NER)", "Text classification", "TF-IDF", "FP-Growth", "Model evaluation"],
  },
  {
    title: "Databases, cloud & tools",
    blurb: "Where the data lives and what runs around it.",
    skills: ["Cassandra", "Elasticsearch", "RabbitMQ", "AWS (EC2, S3)", "Snowflake (course)", "Docker", "Flask", "FastAPI"],
  },
];

export const EXPERIENCES = [
  {
    year: "Jul 2025 – Oct 2026",
    role: "AI Model Evaluator, Data Analysis & Engineering",
    company: "Outlier AI & Mercor",
    location: "Contract · Remote",
    points: [
      "Audited 150+ AI-generated data analysis and engineering deliverables by tracing each figure and conclusion back to its source.",
      "Flagged logic errors, slow queries and missed edge cases in AI-generated SQL and PySpark code through written reviews used to train the models.",
      "Ranked LLM answers on logic, accuracy and relevance against scoring rubrics for use as RLHF training data.",
      "Wrote Python coding and debugging tasks with worked answers, which were used to train generative AI models.",
    ],
    technologies: ["SQL", "PySpark", "Python", "LLM evaluation", "RLHF"],
  },
  {
    year: "Sep 2024 – Feb 2025",
    role: "Customer Analyst",
    company: "Gold's Gym UK",
    location: "London, UK",
    points: [
      "Traced member churn in cancellation data with Excel PivotTables and VLOOKUP, which showed the factors behind drop-off.",
      "Analysed membership sign-ups and retention in Excel and Power BI, so customer acquisition could be tracked.",
      "Cleaned and analysed point-of-sale data to plan staffing and menu changes for the gym's peak hours.",
    ],
    technologies: ["Power BI", "Excel", "Churn analysis", "Retention analysis"],
  },
  {
    year: "Mar 2022 – Sep 2023",
    role: "Software Engineer, Big Data",
    company: "IndiaMART",
    location: "Noida, India",
    highlight: "Named a Top Performer for the year",
    points: [
      "Merged data from 3 source formats with mismatched schemas into one training schema for the search models by writing Python ETL scripts for field mapping and type normalisation.",
      "Collected 500,000+ bilingual records from PDFs, dictionaries and articles with BeautifulSoup and Selenium as training data for the search query-correction models.",
      "Cleaned Hinglish, transliterated and misspelt search queries in Python, so the query classifier trained on consistent text.",
      "Replaced manual audit-data requests with a self-service React and Flask tool used by 4 teams, which saved about 10 hours of manual work a week.",
      "Worked with Cassandra and RabbitMQ to implement a cache for frequently classified search queries, which cut search latency by about 40% on a marketplace with 100M+ quarterly visits.",
      "Designed and deployed a transformer-based query-intent model for product search, which raised click-through rate by 12%.",
      "Analysed product search data from several sources in Google Analytics to find problem areas such as zero-result searches.",
      "Monitored query volumes, error rates and response times in 5 Kibana dashboards, which were used to debug search failures.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "SQL",
      "BeautifulSoup",
      "Selenium",
      "Cassandra",
      "RabbitMQ",
      "Kibana",
      "Google Analytics",
      "Flask",
    ],
  },
];

// The featured data engineering project shown at the top of Projects.
export const FEATURED_PROJECT = {
  title: "NL Energy Lakehouse",
  status: "Live · monitored daily · dbt migration next",
  category: "Data & Analytics Engineering",
  link: "https://github.com/coderajyash/nl-energy-lakehouse",
  summary:
    "What makes electricity cheap or expensive in the Netherlands? A daily batch pipeline loads Dutch prices, demand, generation and weather since January 2025 into Databricks, models them as a star schema and feeds a Power BI report.",
  points: [
    "Scheduled daily downloads from 2 REST APIs on GitHub Actions, with up to 5 attempts per call and a check on every response, so an outage at one source does not stop the other.",
    "Merged 915,000 power generation rows into silver Delta tables with PySpark, so each run wrote only new or changed rows.",
    "Modelled prices, demand, generation and weather as a SQL star schema with 2 fact tables and 3 dimensions.",
    "Wrote 8 SQL data checks, 6 that stop the Databricks job and 2 that only warn, which caught non-generation series before they reached the totals.",
    "Found that the Databricks job had not been triggered for a month without any error, and added a daily watchdog on GitHub Actions that raises an alert if no run starts within 30 hours.",
    "Built a weekly repair job that finds days with missing prices or demand in the last 90 days and downloads them again, so gaps no longer need a manual search.",
    "Ran Ruff and 11 pytest tests on every push through GitHub Actions CI, including simulated API outages and broken responses.",
    "Found that power at 19:00 cost about 3 times as much as at 13:00, and that the greenest days averaged about 37% lower prices than the least green (data to 13 November 2026).",
  ],
  flow: [
    "Energy-Charts + Open-Meteo APIs",
    "Bronze · raw Delta",
    "Silver · cleaned PySpark",
    "Gold · SQL star schema + 8 data checks",
    "Power BI",
  ],
  technologies: ["Databricks", "PySpark", "Delta Lake", "SQL", "Python", "GitHub Actions", "Power BI"],
};

// Set `link` to null for projects without a public page.
// Cards show the first 3 points; the rest open with the "more" button.
export const PROJECTS = [
  {
    title: "Formula 1 Lakehouse on Azure Databricks",
    category: "Data Engineering · Course project",
    link: "https://github.com/coderajyash/F1-Databricks",
    points: [
      "Orchestrated 15+ dependent tasks in one Lakeflow job, so each layer ran only after its upstream tables loaded.",
      "Combined race and sprint results into one fact table with race, driver and constructor dimensions for the SQL dashboards.",
      "Removed duplicates and null keys from race and sprint results in PySpark, so each driver had one row per session.",
      "Added an ingestion time and source file column to every bronze table, so each row could be traced to its raw file.",
    ],
    technologies: ["PySpark", "Delta Lake", "Databricks SQL", "Lakeflow Jobs", "Star schema"],
  },
  {
    title: "Local Document Chat: Private RAG over PDFs",
    category: "Applied AI · RAG",
    link: "https://github.com/coderajyash/RAG-pdf-chat",
    points: [
      "Built a RAG app that answers questions over long PDFs with a local Llama 3.2 model, so no document left the machine.",
      "Indexed overlapping PDF chunks as embeddings in Qdrant, so questions matched passages by meaning, not exact words.",
      "Limited answers to the 3 closest chunks with a system prompt, so the model could reply that the PDF holds no answer.",
      "Split indexing and chat into separate LangChain scripts, so each PDF was indexed once and could be queried many times.",
    ],
    technologies: ["Python", "LangChain", "Hugging Face", "Qdrant", "Ollama", "Docker"],
  },
  {
    title: "Search Ranking for Fashion E-commerce",
    category: "Machine Learning · MSc dissertation",
    link: "https://github.com/coderajyash/Msc-Project",
    points: [
      "Trained a custom spaCy NER model on product text to extract brand names from queries, so searches could filter by brand.",
      "Trained a logistic regression classifier for 8 product categories, which reached about 96% accuracy on held-out data.",
      "Added both predictions to Elasticsearch queries in a Flask app, which cut the results per search by about 54% on average across 1,000 test queries.",
      "Tagged brand names in 526,000+ product descriptions with a Python script, so the NER model needed no manual annotation.",
    ],
    technologies: ["Python", "spaCy", "scikit-learn", "Elasticsearch", "Flask"],
  },
  {
    title: "UK Retail Market Basket Analysis",
    category: "Data Analysis",
    link: "https://github.com/coderajyash/Data-Analytics/tree/main/Data%20Science%20Project",
    points: [
      "Mined 500,000+ retail transactions with FP-Growth and ranked the rules by support, confidence and lift, which gave a list of product-bundling candidates.",
      "Plotted product networks with networkx and Matplotlib, which showed the products that customers bought together.",
    ],
    technologies: ["Python", "Pandas", "mlxtend", "Matplotlib", "Seaborn", "networkx"],
  },
  {
    title: "AI Handwritten Maths Solver",
    category: "Applied AI",
    link: "https://github.com/coderajyash/calc-be",
    points: [
      "Built a FastAPI backend that sends drawings to the Gemini API, so users got parsed answers to handwritten equations.",
      "Wrote a prompt that fixes the answer format as a list of dictionaries, so the backend could parse each result in Python.",
    ],
    technologies: ["Python", "FastAPI", "Gemini API", "React"],
  },
  {
    title: "Heart Disease Risk Prediction",
    category: "Machine Learning · MSc project",
    link: null,
    points: [
      "Cleaned and prepared a patient health dataset for model training.",
      "Trained a deep learning model in PyTorch and tested it on held-out records, so its score came from unseen cases.",
    ],
    technologies: ["Python", "PyTorch"],
  },
];

export const EDUCATIONS = [
  {
    year: "Sep 2023 – Sep 2024",
    degree: "MSc Computer Science",
    university: "Queen Mary University of London",
    grade: "Merit",
    coursework: ["Machine Learning", "Data Analytics", "Database Design", "System Design"],
  },
  {
    year: "Aug 2018 – May 2022",
    degree: "B.Tech Information Technology",
    university: "JSS Academy of Technical Education",
    grade: "Distinction",
    coursework: ["Database Management", "Data Structures", "Algorithms", "Computer Networks"],
  },
];

export const CERTIFICATIONS = [
  {
    title: "Associate Data Engineer",
    provider: "DataCamp",
    link: "https://www.datacamp.com/completed/statement-of-accomplishment/track/4a4fd049711b9d62b665a2476b99fea899f10e3f",
    tags: ["Data pipelines", "Data warehousing"],
  },
  {
    title: "Claude Code in Action",
    provider: "Anthropic",
    link: "https://verify.skilljar.com/c/2jnqrbcxpswr",
    tags: ["AI-assisted coding", "Claude Code"],
  },
  {
    title: "Machine Learning with Python",
    provider: "IBM · Coursera",
    link: "https://coursera.org/share/65b6c912935f854adcac6f7042e77292",
    tags: ["Regression", "Model evaluation"],
  },
  // On the master resume, but each card opens its certificate, so these need a link first.
  // Paste the certificate URL and uncomment. Adding all three fills a second row.
  // {
  //   title: "Advanced Data Engineering with Snowflake",
  //   provider: "Coursera",
  //   link: "",
  //   tags: ["Snowflake", "Data pipelines"],
  // },
  // {
  //   title: "Microsoft Azure Fundamentals (AZ-900) Track",
  //    provider: "DataCamp",
  //    link: "https://www.datacamp.com/completed/statement-of-accomplishment/track/5e0f90d3624b1f7cb3166b80d0f372c4b76d085a?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
  //   tags: ["Microsoft Azure", "Cloud concepts"],
  //  },
  // {
  //   title: "Go Beyond the Numbers: Translate Data into Insights",
  //   provider: "Google · Coursera",
  //   link: "",
  //   tags: ["Data visualisation", "Data storytelling"],
  // },
];

export const CONTACT = {
  location: "Amsterdam, Netherlands (open to relocating within the Netherlands and India)",
  numbers: ["+31 6 84209600", "+91 9773861502"],
  email: "yashrajsingh.nl@gmail.com",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];