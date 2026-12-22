export const SPECIALIZATIONS = ["CSE", "AI & ML", "AI & DS", "Data Science", "IT", "Cyber Security", "IoT", "Cloud Computing"] as const;
export type Specialization = (typeof SPECIALIZATIONS)[number];
export type Level = "mini" | "major";

export type Project = {
  slug: string;
  title: string;
  level: Level;
  specialization: Specialization;
  category: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
};

const slugify = (text: string) =>
  text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const make = (level: Level, specialization: Specialization, title: string, description: string, tech: string): Project => ({
  slug: `${level}-${slugify(title)}`,
  title,
  level,
  specialization,
  category: specialization,
  description,
  technologies: tech.split(",").map((t) => t.trim()),
});

const mini = (s: Specialization, title: string, description: string, tech: string) => make("mini", s, title, description, tech);
const major = (s: Specialization, title: string, description: string, tech: string) => make("major", s, title, description, tech);

// These are project topics we mentor, built with tools that are widely used in industry.
// Add or edit entries here and they appear on the Projects page and the mentorship pages.
export const PROJECTS: Project[] = [
  // ---------- Mini projects ----------
  mini("CSE", "Student Attendance Management System", "Records class attendance and produces monthly reports for faculty.", "React, Node.js, MongoDB"),
  mini("CSE", "Online Library Management System", "Catalogue, issue and return of books with due-date tracking.", "Java, JDBC, MySQL"),
  mini("CSE", "Expense Tracker Web App", "Logs daily expenses by category and charts monthly spending.", "React, Express, MongoDB"),
  mini("CSE", "Task Manager with Email Reminders", "Organises tasks by priority and emails reminders before deadlines.", "Django, SQLite"),
  mini("CSE", "Online Quiz and Examination Portal", "Timed multiple-choice tests with automatic scoring and results.", "React, Node.js, MongoDB"),
  mini("CSE", "Real-Time Chat Application", "One-to-one and group messaging using WebSockets.", "Node.js, Socket.io, React"),
  mini("CSE", "Hospital Appointment Booking System", "Patients book slots with doctors and receive confirmations.", "Django, PostgreSQL"),
  mini("CSE", "URL Shortener with Click Analytics", "Creates short links and counts visits by day.", "Flask, SQLite"),

  mini("AI & ML", "Spam Email Classifier", "Classifies messages as spam or not spam using text features.", "Python, scikit-learn"),
  mini("AI & ML", "House Price Prediction", "Predicts property prices from size, location and amenities.", "Python, pandas, scikit-learn"),
  mini("AI & ML", "Handwritten Digit Recognition", "A neural network that reads digits from images.", "TensorFlow, Keras"),
  mini("AI & ML", "Movie Recommendation System", "Suggests films based on the content of titles a user likes.", "Python, pandas"),
  mini("AI & ML", "Sentiment Analysis of Product Reviews", "Labels reviews as positive, negative or neutral.", "Python, NLTK, scikit-learn"),
  mini("AI & ML", "Face Mask Detection", "Detects whether a person in an image is wearing a mask.", "OpenCV, Keras"),
  mini("AI & ML", "Plant Leaf Disease Classifier", "Identifies common leaf diseases from photographs.", "TensorFlow, Keras"),
  mini("AI & ML", "FAQ Chatbot with Intent Classification", "Answers common questions by recognising what the user is asking.", "Python, NLTK"),

  mini("AI & DS", "Customer Churn Prediction", "Finds customers likely to leave a service using usage data.", "Python, scikit-learn"),
  mini("AI & DS", "Credit Card Fraud Detection", "Flags unusual transactions in a highly imbalanced dataset.", "Python, imbalanced-learn"),
  mini("AI & DS", "Sales Forecasting with Time Series", "Forecasts monthly sales from historical records.", "pandas, statsmodels"),
  mini("AI & DS", "Fake News Detection", "Classifies news headlines and articles as reliable or misleading.", "Python, NLP, scikit-learn"),
  mini("AI & DS", "Loan Approval Prediction", "Predicts loan approval from applicant details.", "Python, scikit-learn"),
  mini("AI & DS", "Student Performance Predictor", "Estimates exam outcomes from study habits and attendance.", "Python, pandas, scikit-learn"),

  mini("Data Science", "Public Health Data Dashboard", "Interactive charts of public health indicators over time.", "Python, Plotly"),
  mini("Data Science", "Cricket Match Statistics Analysis", "Explores batting and bowling trends across seasons.", "pandas, Matplotlib"),
  mini("Data Science", "Travel and Tourism Data Analysis", "Finds seasonal patterns and popular destinations in tourism data.", "Python, Seaborn"),
  mini("Data Science", "E-commerce Sales Dashboard", "Summarises revenue, products and regions in one dashboard.", "Power BI, Excel"),
  mini("Data Science", "Social Media Trend Analysis", "Tracks topics and engagement over time from public post data.", "Python, pandas"),
  mini("Data Science", "Road Accident Data Analysis", "Identifies when and where accidents are most frequent.", "pandas, Seaborn"),

  mini("IT", "Inventory Management System", "Tracks stock levels, suppliers and reorder alerts.", "Java, MySQL"),
  mini("IT", "Employee Leave Management Portal", "Employees apply for leave and managers approve online.", "Django, PostgreSQL"),
  mini("IT", "Online Food Ordering System", "Browse a menu, place orders and track their status.", "React, Node.js, MongoDB"),
  mini("IT", "College Event Registration Portal", "Students register for events and organisers see attendance.", "React, Node.js, MongoDB"),
  mini("IT", "Helpdesk Ticketing System", "Users raise issues and support staff track them to closure.", "Django, SQLite"),
  mini("IT", "Bus Ticket Reservation System", "Search routes, choose seats and book tickets.", "Java, Spring Boot, MySQL"),

  mini("Cyber Security", "Password Strength Checker and Generator", "Rates passwords and generates strong ones.", "Python"),
  mini("Cyber Security", "Phishing URL Detection", "Classifies web links as safe or suspicious from their features.", "Python, scikit-learn"),
  mini("Cyber Security", "Network Port Scanner for Authorised Testing", "Lists open ports on machines you are permitted to test.", "Python, sockets"),
  mini("Cyber Security", "File Encryption Tool", "Encrypts and decrypts files with a password using AES.", "Python, cryptography"),
  mini("Cyber Security", "Secure Login with One-Time Password", "Adds a second verification step to a sign-in flow.", "Node.js, Express"),
  mini("Cyber Security", "Log Analyzer for Suspicious Activity", "Scans server logs and highlights repeated failed sign-ins.", "Python"),

  mini("IoT", "Smart Home Light Control", "Switches lights on and off from a phone over Wi-Fi.", "ESP32, MQTT"),
  mini("IoT", "Temperature and Humidity Monitor", "Reads sensors and shows live values on a web page.", "Arduino, DHT11"),
  mini("IoT", "Smart Dustbin with Fill-Level Alert", "Measures how full a bin is and sends an alert.", "Arduino, ultrasonic sensor"),
  mini("IoT", "RFID Attendance System", "Marks attendance when a card is scanned.", "Arduino, RFID"),
  mini("IoT", "Soil Moisture Based Irrigation", "Switches a pump on when soil is too dry.", "ESP8266, soil sensor"),

  mini("Cloud Computing", "Static Website Hosting on AWS S3", "Hosts a website on cloud storage with a content delivery network.", "AWS S3, CloudFront"),
  mini("Cloud Computing", "Automated Deployment with GitHub Actions", "Builds and deploys an app every time code is pushed.", "GitHub Actions, Docker"),
  mini("Cloud Computing", "Dockerised Web Application", "Packages a web app and its database into containers.", "Docker, Docker Compose"),
  mini("Cloud Computing", "Serverless Contact Form API", "Receives form submissions through a serverless function.", "AWS Lambda, API Gateway"),
  mini("Cloud Computing", "Cloud File Storage and Sharing App", "Upload files to the cloud and share links.", "AWS S3, Node.js"),

  // ---------- Major projects ----------
  major("CSE", "E-Learning Platform with Progress Tracking", "Courses, lessons, quizzes and per-learner progress with role-based access.", "MERN, JWT"),
  major("CSE", "Hospital Management System", "Patient records, appointments, billing and staff roles in one system.", "Spring Boot, React, MySQL"),
  major("CSE", "Online Examination System with Proctoring Alerts", "Timed exams with tab-switch detection and an examiner dashboard.", "React, Node.js, MongoDB"),
  major("CSE", "Job Portal with Resume Matching", "Employers post jobs and candidates are ranked by skills match.", "MERN, NLP"),
  major("CSE", "Collaborative Code Editor", "Several users edit the same file in real time.", "React, Socket.io, Node.js"),
  major("CSE", "Microservices-Based E-Commerce Platform", "Catalogue, cart, orders and payments split into independent services.", "Spring Boot, Docker, PostgreSQL"),
  major("CSE", "Real-Time Ride Booking System", "Riders request trips and drivers are matched on a live map.", "Node.js, MongoDB, Socket.io"),
  major("CSE", "Kanban Project Management Tool", "Boards, tasks, comments and team roles for managing work.", "React, Node.js, PostgreSQL"),

  major("AI & ML", "Pneumonia Detection from Chest X-rays", "A deep learning model that flags likely pneumonia in X-ray images.", "TensorFlow, CNN"),
  major("AI & ML", "Resume Screening with NLP", "Extracts skills from resumes and ranks them against a job description.", "spaCy, Python"),
  major("AI & ML", "Real-Time Object Detection System", "Detects and labels objects in live video.", "YOLO, OpenCV"),
  major("AI & ML", "Speech Emotion Recognition", "Predicts the emotion in a speaker's voice from audio features.", "librosa, Keras"),
  major("AI & ML", "Question Answering System with Transformers", "Answers questions from a set of documents.", "Hugging Face, Python"),
  major("AI & ML", "Crop Disease Detection Mobile App", "Diagnoses crop diseases from phone photos with an on-device model.", "TensorFlow Lite, Android"),
  major("AI & ML", "Personalised Recommendation Engine", "Recommends items using collaborative filtering on user behaviour.", "Python, scikit-learn"),
  major("AI & ML", "Driver Drowsiness Detection", "Watches a driver's eyes and raises an alert when they close.", "OpenCV, Keras"),

  major("AI & DS", "Predictive Maintenance for Industrial Machines", "Predicts equipment failure from sensor readings.", "Python, XGBoost"),
  major("AI & DS", "Stock Price Trend Forecasting with LSTM", "A learning exercise in forecasting price trends with sequence models.", "Python, Keras"),
  major("AI & DS", "Customer Segmentation and Lifetime Value", "Groups customers by behaviour and estimates their long-term value.", "Python, scikit-learn"),
  major("AI & DS", "Fraud Detection on Transaction Streams", "Scores payments as they arrive and flags risky ones.", "Python, Spark"),
  major("AI & DS", "Healthcare Readmission Risk Prediction", "Estimates which patients are likely to return to hospital.", "Python, scikit-learn"),
  major("AI & DS", "Retail Demand Forecasting", "Forecasts product demand per store to plan stock.", "Python, Prophet"),

  major("Data Science", "End-to-End Business Intelligence Dashboard", "From raw database tables to a finished, filterable dashboard.", "Power BI, SQL"),
  major("Data Science", "Big Data Log Analytics with Spark", "Processes large log files to find usage and error patterns.", "PySpark"),
  major("Data Science", "Customer Review Topic Modelling", "Discovers the main themes in thousands of reviews.", "Python, gensim"),
  major("Data Science", "Air Quality Analysis and Prediction", "Analyses pollution data and predicts future readings.", "Python, pandas, scikit-learn"),
  major("Data Science", "ETL Data Pipeline with Airflow", "Scheduled pipeline that extracts, cleans and loads data into a warehouse.", "Airflow, Python, PostgreSQL"),
  major("Data Science", "Social Network Analysis", "Maps connections and finds influential nodes in a network.", "Python, NetworkX"),

  major("IT", "Mini ERP for Small Businesses", "Sales, purchases, inventory and invoicing in one application.", "Spring Boot, React, MySQL"),
  major("IT", "Learning Management System", "Course delivery, assignments, grading and announcements.", "Django, PostgreSQL"),
  major("IT", "Online Banking Simulation", "Accounts, transfers and statements with secure authentication.", "Spring Boot, JWT"),
  major("IT", "Smart Campus Management Portal", "Timetables, attendance, notices and results for a college.", "MERN"),
  major("IT", "Supply Chain Tracking Platform", "Follows goods from supplier to customer with status updates.", "Node.js, MongoDB, Maps API"),
  major("IT", "Document Management with Approval Workflow", "Versioned documents routed through review and approval.", "Django, PostgreSQL"),

  major("Cyber Security", "Machine Learning Intrusion Detection System", "Classifies network traffic as normal or malicious.", "Python, scikit-learn"),
  major("Cyber Security", "End-to-End Encrypted Messaging App", "Chat where only the sender and receiver can read messages.", "Node.js, WebCrypto"),
  major("Cyber Security", "Malware Classification from Static Features", "A defensive study that classifies files using features extracted without running them.", "Python, scikit-learn"),
  major("Cyber Security", "Web Vulnerability Assessment Dashboard", "Runs authorised scans on your own sites and reports findings.", "Python, OWASP ZAP"),
  major("Cyber Security", "Blockchain-Based Certificate Verification", "Issues certificates that anyone can verify against a public ledger.", "Solidity, Ethereum testnet, React"),
  major("Cyber Security", "Security Event Monitoring Dashboard", "Collects logs and visualises alerts in one place.", "ELK Stack"),

  major("IoT", "Smart Agriculture Monitoring and Irrigation", "Sensors, automated watering and a farmer dashboard.", "ESP32, MQTT, React"),
  major("IoT", "Industrial Environment Monitoring with Alerts", "Tracks temperature and gas levels and sends alerts.", "Raspberry Pi, MQTT, Grafana"),
  major("IoT", "Smart Energy Meter with Usage Analytics", "Measures power use and shows trends over time.", "ESP32, InfluxDB"),
  major("IoT", "Vehicle Tracking System", "Shows a vehicle's live location and trip history.", "GPS module, Node.js"),
  major("IoT", "Health Monitoring Wearable Prototype", "Reads pulse and temperature and sends them to an app.", "ESP32, pulse sensor"),

  major("Cloud Computing", "Multi-Tier Application on AWS with Auto Scaling", "Web, application and database tiers that scale with load.", "AWS EC2, Load Balancer, RDS"),
  major("Cloud Computing", "CI/CD Pipeline with Jenkins, Docker and Kubernetes", "Automates build, test and deployment to a cluster.", "Jenkins, Docker, Kubernetes"),
  major("Cloud Computing", "Infrastructure as Code with Terraform", "Creates a complete cloud environment from code.", "Terraform, AWS"),
  major("Cloud Computing", "Serverless Image Processing Pipeline", "Resizes and stores images automatically on upload.", "AWS Lambda, S3"),
  major("Cloud Computing", "Monitoring Stack with Prometheus and Grafana", "Collects metrics from services and visualises them.", "Prometheus, Grafana, Docker"),
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectsByLevel = (level: Level) => PROJECTS.filter((p) => p.level === level);
