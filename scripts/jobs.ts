import {
  Currency,
  JobMode,
  JobStatus,
  JobType,
} from "@/generated/prisma/client";

export const placeholderJobs = [
  {
    companyLogo: "",
    companyName: "Stripe",
    experience: "1-3",
    role: "Full-Stack Developer",
    jobType: JobType.FULL_TIME,
    location: "Mysore",
    jobMode: JobMode.HYBRID,
    salary: 1500000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["react.js", "typescript", "postgresql", "node.js", "jwt"],
    openings: 2,
    description: `
#### About Stripe
Stripe is a global technology company that builds economic infrastructure for the internet. We are looking for a Full-Stack Developer with experience in React.js, TypeScript, Node.js, PostgreSQL, and JWT to help develop and maintain our financial technology solutions.

#### Key Responsibilities
- Develop, test, and deploy scalable full-stack applications.
- Collaborate with cross-functional teams to define new features.
- Optimize applications for speed and performance.
- Ensure application security and data protection.
- Conduct code reviews and mentor junior developers.

#### Qualifications
- 1-3 years of experience in full-stack development.
- Strong proficiency in React.js, TypeScript, Node.js, and PostgreSQL.
- Understanding of authentication mechanisms like JWT.
- Experience with cloud technologies is a plus.
- Strong problem-solving and debugging skills.
    `,
  },
  {
    companyLogo: "",
    companyName: "Vercel",
    experience: "0-1",
    role: "Front-End Developer",
    jobType: JobType.INTERNSHIP,
    location: "Bengaluru",
    jobMode: JobMode.ONSITE,
    salary: 300000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["javascript", "react.js", "typescript", "sass"],
    openings: 4,
    description: `
#### About Vercel
Vercel is a cloud platform for static sites and Serverless Functions. We are seeking a Front-End Developer Intern with a passion for building fast, interactive web applications using JavaScript, React.js, TypeScript, and Sass.

#### Key Responsibilities
- Assist in front-end development and UI/UX improvements.
- Work with the team to implement new features.
- Optimize performance and ensure accessibility standards.
- Fix bugs and participate in code reviews.

#### Qualifications
- Familiarity with JavaScript, React.js, TypeScript, and Sass.
- Understanding of responsive web design principles.
- Ability to work in a collaborative team environment.
- Strong problem-solving skills.
    `,
  },
  {
    companyLogo: "",
    companyName: "OpenAI",
    experience: "0-2",
    role: "Full-Stack Developer",
    jobType: JobType.FULL_TIME,
    location: "Noida",
    jobMode: JobMode.REMOTE,
    salary: 1000000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["next.js", "typescript", "mongodb"],
    openings: 1,
    description: `
#### About OpenAI
OpenAI is an AI research and deployment company. We are seeking a Full-Stack Developer with expertise in Next.js, TypeScript, and MongoDB to work on AI-powered applications.

#### Key Responsibilities
- Develop and maintain scalable full-stack applications.
- Work with AI researchers to integrate AI models.
- Optimize performance for high-traffic applications.
- Manage databases and ensure security best practices.

#### Qualifications
- 0-2 years of experience in full-stack development.
- Proficiency in Next.js, TypeScript, and MongoDB.
- Experience with API development and cloud services.
- Strong debugging and problem-solving skills.
    `,
  },
  {
    companyLogo: "",
    companyName: "Swiggy",
    experience: "1-4",
    role: "Data Analyst",
    jobType: JobType.INTERNSHIP,
    location: "Hyderabad",
    jobMode: JobMode.ONSITE,
    salary: 400000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["SQL", "Python", "Pandas", "NumPy"],
    openings: 6,
    description: `
#### About Swiggy
Swiggy is India's leading food delivery service. We are looking for a Data Analyst Intern to assist in analyzing business data and extracting insights.

#### Key Responsibilities
- Analyze large datasets using SQL and Python.
- Generate reports and dashboards for business teams.
- Identify trends and suggest improvements.
- Work with cross-functional teams to provide data-driven insights.

#### Qualifications
- Proficiency in SQL, Python, Pandas, and NumPy.
- Strong analytical skills and attention to detail.
- Ability to visualize data insights effectively.
- Good communication skills.
    `,
  },
  {
    companyLogo: "",
    companyName: "Zomato",
    experience: "0-2",
    role: "Back-End Developer",
    jobType: JobType.FULL_TIME,
    location: "Pune",
    jobMode: JobMode.HYBRID,
    salary: 1200000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Java", "Spring Boot", "OAuth"],
    openings: 4,
    description: `
#### About Zomato
Zomato is a leading food delivery and restaurant discovery platform. We are looking for a Back-End Developer to work on scalable back-end systems using Java and Spring Boot.

#### Key Responsibilities
- Develop and maintain RESTful APIs.
- Implement authentication and authorization mechanisms.
- Optimize database queries for performance.
- Work closely with front-end developers and product teams.

#### Qualifications
- Strong experience in Java and Spring Boot.
- Understanding of OAuth and authentication mechanisms.
- Knowledge of database management and optimization.
- Experience with cloud services is a plus.
    `,
  },
  {
    companyLogo: "",
    companyName: "Microsoft",
    experience: "2-4 years",
    role: "DevOps Engineer",
    jobType: JobType.FULL_TIME,
    location: "Hyderabad",
    jobMode: JobMode.ONSITE,
    salary: 1600000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Docker", "Kubernetes", "AWS", "Go", "Python"],
    openings: 1,
    description: `
#### About Microsoft
Microsoft is a global leader in software, services, devices, and solutions that help people and businesses realize their full potential. Renowned for products like Windows, Onsite, and Azure, Microsoft is continually innovating in the field of technology.

#### Job Description
We are looking for a talented and dedicated **DevOps Engineer** to join Microsoft's cloud and infrastructure team. You will be responsible for deploying, automating, and maintaining cloud infrastructure using modern DevOps practices.

#### Key Responsibilities
- Develop and maintain cloud infrastructure using AWS, Docker, and Kubernetes.
- Automate deployment pipelines and infrastructure as code (IaC).
- Monitor system performance, troubleshoot issues, and ensure security compliance.
- Work closely with development and operations teams to improve system reliability.
- Implement CI/CD best practices and optimize workflows.

#### Qualifications
- Bachelor's degree in Computer Science, Engineering, or a related field.
- 2+ years of experience in DevOps, cloud computing, or infrastructure automation.
- Strong knowledge of AWS services, Docker, Kubernetes, and infrastructure automation tools.
- Proficiency in scripting languages such as Python or Go.
- Excellent problem-solving and collaboration skills.

#### Benefits
- Competitive salary package.
- Professional growth and learning opportunities.
- Access to cutting-edge cloud technologies and projects.
- Diverse and inclusive work environment.

Microsoft is an equal opportunity employer and supports workforce diversity.
    `,
  },
  {
    companyLogo: "",
    companyName: "Apple",
    experience: "3-6 years",
    role: "Android Developer",
    jobType: JobType.PART_TIME,
    location: "Bengaluru",
    jobMode: JobMode.REMOTE,
    salary: 900000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Java", "Kotlin"],
    openings: 4,
    description: `
#### About Apple
Apple is a pioneer in personal technology and a global leader in innovation, known for its iconic products like the iPhone, iPad, and Mac. Our mission is to create products that enrich people's lives and help them achieve their dreams.

#### Job Description
We are seeking an experienced **Android Developer** to join our team. You will work on developing and maintaining high-quality Android applications that align with Apple's standards of excellence.

#### Key Responsibilities
- Develop, test, and deploy Android applications using Java and Kotlin.
- Collaborate with designers and product teams to deliver intuitive mobile experiences.
- Optimize applications for performance, security, and scalability.
- Debug and resolve technical issues in a timely manner.
- Stay updated with the latest Android development trends and best practices.

#### Qualifications
- Bachelor's or Master's degree in Computer Science, Software Engineering, or a related field.
- 3+ years of experience in Android development.
- Strong expertise in Java, Kotlin, and Android SDK.
- Familiarity with RESTful APIs and third-party libraries.
- Excellent problem-solving skills and attention to detail.

#### Benefits
- Flexible work hours with remote work options.
- Competitive salary and performance-based incentives.
- Professional growth opportunities within Apple.
- Employee discounts on Apple products.

Apple is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "Shopify",
    experience: "5-6 years",
    role: "iOS Developer",
    jobType: JobType.FULL_TIME,
    location: "Noida",
    jobMode: JobMode.ONSITE,
    salary: 1800000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Swift"],
    openings: 3,
    description: `
#### About Shopify
Shopify is a leading global commerce company, providing trusted tools to start, grow, market, and manage a retail business of any size. Shopify makes commerce better for everyone with a platform and services that are engineered for reliability while delivering a better shopping experience for consumers everywhere.

#### Job Description
We are hiring an experienced **iOS Developer**  to work on Shopify’s mobile applications. You will design and develop high-quality iOS applications that enhance the e-commerce experience for millions of users.

#### Key Responsibilities
- Design and build advanced iOS applications using Swift.
- Collaborate with cross-functional teams to define, design, and implement new features.
- Ensure performance, quality, and responsiveness of applications.
- Maintain and improve existing applications by fixing bugs and optimizing performance.
- Stay updated with emerging iOS development trends and best practices.

#### Qualifications
- Bachelor's degree in Computer Science or a related field.
- 5+ years of experience in iOS development.
- Proficiency in Swift and iOS frameworks.
- Experience integrating third-party APIs and SDKs.
- Strong problem-solving and debugging skills.

#### Benefits
- Competitive salary and benefits.
- Professional development opportunities.
- Opportunity to work on cutting-edge mobile projects.

Shopify is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "TechCorp",
    experience: "3-5 years",
    role: "Software Developer",
    jobType: JobType.FULL_TIME,
    location: "Mysore",
    jobMode: JobMode.HYBRID,
    salary: 1200000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Java", "Spring Boot", "MySQL"],
    openings: 3,
    description: `
    #### About TechCorp
TechCorp is a technology-driven company focused on building scalable and reliable software solutions. We use modern technologies to deliver high-quality products while fostering a collaborative and growth-oriented engineering culture.

#### Job Description
We are hiring an experienced **Software Developer** to work on backend applications at TechCorp. You will design, develop, and maintain scalable software solutions using Java and Spring Boot in a hybrid work environment based in Mysore.

#### Key Responsibilities
- Develop and maintain scalable software solutions using Java and Spring Boot.
- Design, implement, and optimize MySQL database schemas and queries.
- Collaborate with cross-functional teams to define, design, and implement new features.
- Ensure application performance, security, and reliability.
- Debug, troubleshoot, and resolve production issues.
- Follow best coding practices and participate in code reviews.

#### Qualifications
- Bachelor's degree in Computer Science or a related field.
- 3–5 years of experience in software development.
- Strong proficiency in Java and Spring Boot.
- Experience working with MySQL or other relational databases.
- Understanding of RESTful APIs and backend architecture.
- Strong problem-solving and analytical skills.

#### Benefits
- Competitive salary package.
- Hybrid work model.
- Full-time employment with long-term growth opportunities.
- Opportunity to work on scalable, real-world projects.

TechCorp is an equal opportunity employer committed to diversity and inclusion.

    `,
  },
  {
    companyLogo: "",
    companyName: "Innovate IT",
    experience: "2-4 years",
    role: "Front-End Developer",
    jobType: JobType.PART_TIME,
    location: "Mysore",
    jobMode: JobMode.REMOTE,
    salary: 8500000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    openings: 2,
    description: `
    #### About Innovate IT
Innovate IT is a forward-thinking technology company focused on delivering modern and user-centric digital solutions. We specialize in building responsive, high-quality web applications that provide excellent user experiences across platforms.

#### Job Description
We are hiring a talented **Front-End Developer** to work on building interactive and responsive user interfaces for web applications. You will collaborate with designers and backend developers to create seamless user experiences in a fully remote, part-time role.

#### Key Responsibilities
- Develop and maintain user-facing features using HTML, CSS, JavaScript, and React.
- Build reusable components and front-end libraries for future use.
- Ensure the technical feasibility of UI/UX designs.
- Optimize applications for maximum speed and scalability.
- Collaborate with backend developers to integrate APIs.
- Ensure cross-browser compatibility and responsive design.

#### Qualifications
- Bachelor's degree in Computer Science or a related field.
- 2–4 years of experience in front-end development.
- Strong proficiency in HTML, CSS, and JavaScript.
- Hands-on experience with React.
- Understanding of responsive design and web accessibility.
- Good problem-solving and debugging skills.

#### Benefits
- Competitive part-time salary package.
- Fully remote work environment.
- Flexible working hours.
- Opportunity to work on modern front-end technologies.
- Collaborative and supportive team culture.

Innovate IT is an equal opportunity employer committed to diversity and inclusion.

    `,
  },
  {
    companyLogo: "",
    companyName: "DataWorks",
    experience: "5-8 years",
    role: "Data Scientist",
    jobType: JobType.FULL_TIME,
    location: "Pune",
    jobMode: JobMode.ONSITE,
    salary: 1400000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
    openings: 1,
    description: `
    #### About DataWorks
DataWorks is a data-driven organization focused on transforming raw data into meaningful insights. We help businesses make informed decisions by leveraging advanced analytics, machine learning, and scalable data solutions.

#### Job Description
We are hiring an experienced **Data Scientist** to work on analyzing complex data sets and building predictive models. You will collaborate with engineering and business teams to deliver data-driven insights in an onsite role based in Pune.

#### Key Responsibilities
- Analyze large and complex datasets to identify trends and patterns.
- Build, train, and deploy predictive and machine learning models.
- Develop and maintain data pipelines and analytical workflows.
- Work with SQL databases to extract, transform, and analyze data.
- Apply machine learning techniques using Python and TensorFlow.
- Communicate insights and model results to stakeholders clearly.
- Continuously improve model performance and accuracy.

#### Qualifications
- Bachelor’s or Master’s degree in Data Science, Computer Science, or a related field.
- 5–8 years of experience in data science or analytics roles.
- Strong proficiency in Python and SQL.
- Hands-on experience with machine learning frameworks such as TensorFlow.
- Solid understanding of statistics, data modeling, and algorithms.
- Experience working with large datasets and data visualization tools.
- Strong analytical and problem-solving skills.

#### Benefits
- Competitive salary package.
- Full-time, onsite role in Pune.
- Opportunity to work on advanced data and machine learning projects.
- Collaborative and innovation-focused work environment.
- Career growth and learning opportunities.

DataWorks is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "SecureSys",
    experience: "4-6 years",
    role: "Cybersecurity Analyst",
    jobType: JobType.FULL_TIME,
    location: "Bengaluru",
    jobMode: JobMode.ONSITE,
    salary: 1100000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Network Security", "Firewalls", "Incident Response"],
    openings: 2,
    description: `
    #### About SecureSys
SecureSys is a cybersecurity-focused company dedicated to protecting enterprise IT systems from evolving cyber threats. We provide robust security solutions and proactive monitoring to help organizations maintain secure and resilient infrastructures.

#### Job Description
We are hiring an experienced **Cybersecurity Analyst** to monitor, analyze, and secure enterprise IT systems. In this role, you will be responsible for identifying threats, responding to security incidents, and strengthening the organization’s overall security posture in an onsite role based in Bengaluru.

#### Key Responsibilities
- Monitor enterprise systems and networks for security threats and vulnerabilities.
- Analyze security alerts and respond to incidents in a timely manner.
- Configure, manage, and monitor firewalls and network security controls.
- Conduct security assessments and recommend remediation actions.
- Investigate security breaches and perform incident response activities.
- Maintain security documentation, reports, and compliance records.
- Collaborate with IT and engineering teams to improve security practices.

#### Qualifications
- Bachelor’s degree in Computer Science, Information Security, or a related field.
- 4–6 years of experience in cybersecurity or information security roles.
- Strong knowledge of network security concepts and firewall technologies.
- Hands-on experience with incident response and threat analysis.
- Familiarity with security monitoring tools and best practices.
- Strong analytical, troubleshooting, and communication skills.

#### Benefits
- Competitive salary package.
- Full-time, onsite role in Bengaluru.
- Opportunity to work on critical security infrastructure.
- Collaborative and security-focused work environment.
- Career growth and professional development opportunities.

SecureSys is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "Amazon",
    experience: "3-5 years",
    role: "Cloud Engineer",
    jobType: JobType.FULL_TIME,
    location: "Hyderabad",
    jobMode: JobMode.HYBRID,
    salary: 1250000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["AWS", "Azure", "Kubernetes", "Docker"],
    openings: 1,
    description: `
    #### About Amazon
Amazon is a global technology and e-commerce leader focused on innovation, scalability, and customer obsession. We build highly available and secure cloud solutions that power millions of customers and businesses worldwide.

#### Job Description
We are hiring a skilled **Cloud Engineer** to design, implement, and optimize cloud infrastructure solutions. You will work with modern cloud platforms and container technologies to ensure scalability, reliability, and performance in a hybrid work environment based in Hyderabad.

#### Key Responsibilities
- Design, deploy, and manage cloud infrastructure on AWS and Azure.
- Build and maintain containerized applications using Docker and Kubernetes.
- Ensure high availability, scalability, and security of cloud systems.
- Monitor cloud resources and optimize performance and cost.
- Automate infrastructure provisioning and deployment processes.
- Collaborate with development and DevOps teams to support application delivery.
- Troubleshoot and resolve cloud infrastructure issues.

#### Qualifications
- Bachelor’s degree in Computer Science, Engineering, or a related field.
- 3–5 years of experience in cloud engineering or DevOps roles.
- Strong experience with AWS and Azure cloud platforms.
- Hands-on experience with Docker and Kubernetes.
- Understanding of cloud security, networking, and monitoring concepts.
- Strong problem-solving and troubleshooting skills.

#### Benefits
- Competitive salary package.
- Hybrid work model.
- Opportunity to work on large-scale cloud infrastructure.
- Exposure to cutting-edge cloud and container technologies.
- Professional growth and learning opportunities.

Amazon is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "WebTech",
    experience: "2-3 years",
    role: "Web Developer",
    jobType: JobType.FULL_TIME,
    location: "Chennai",
    jobMode: JobMode.ONSITE,
    salary: 900000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["HTML", "CSS", "PHP", "Laravel"],
    openings: 4,
    description: `
    #### About WebTech
WebTech is a technology-driven company specializing in building dynamic and scalable web solutions. We focus on delivering high-quality websites and applications that help businesses establish a strong online presence.

#### Job Description
We are hiring a motivated **Web Developer** to develop and maintain dynamic websites and web applications. You will work closely with designers and backend teams to deliver reliable and user-friendly solutions in an onsite role based in Chennai.

#### Key Responsibilities
- Develop, test, and maintain dynamic websites using HTML, CSS, PHP, and Laravel.
- Build and integrate backend functionality and APIs.
- Ensure website performance, security, and scalability.
- Collaborate with designers to implement responsive and user-friendly interfaces.
- Troubleshoot, debug, and resolve application issues.
- Maintain code quality and documentation.

#### Qualifications
- Bachelor’s degree in Computer Science or a related field.
- 2–3 years of experience in web development.
- Strong proficiency in HTML and CSS.
- Hands-on experience with PHP and Laravel.
- Understanding of MVC architecture and web security basics.
- Good problem-solving and debugging skills.

#### Benefits
- Competitive salary package.
- Full-time, onsite role in Chennai.
- Opportunity to work on diverse web projects.
- Collaborative and supportive team environment.
- Career growth and learning opportunities.

WebTech is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "AI Innovators",
    experience: "5-7 years",
    role: "Machine Learning Engineer",
    jobType: JobType.FULL_TIME,
    location: "Pune",
    jobMode: JobMode.HYBRID,
    salary: 1350000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Python", "PyTorch", "Deep Learning", "Data Engineering"],
    openings: 2,
    description: `
    #### About AI Innovators
AI Innovators is a technology-driven company focused on building intelligent systems using advanced machine learning and deep learning techniques. We help organizations leverage AI to solve complex problems and deliver data-driven innovation.

#### Job Description
We are hiring an experienced **Machine Learning Engineer** to create, train, and optimize machine learning models. You will work closely with data scientists and engineers to build scalable AI solutions in a hybrid work environment based in Pune.

#### Key Responsibilities
- Design, develop, and optimize machine learning and deep learning models.
- Implement models using Python and PyTorch.
- Work with large datasets and perform data preprocessing and feature engineering.
- Collaborate with data engineering teams to build scalable ML pipelines.
- Evaluate model performance and improve accuracy and efficiency.
- Deploy and monitor machine learning models in production environments.
- Stay updated with the latest advancements in machine learning and AI.

#### Qualifications
- Bachelor’s or Master’s degree in Computer Science, Data Science, or a related field.
- 5–7 years of experience in machine learning or AI-focused roles.
- Strong proficiency in Python.
- Hands-on experience with PyTorch and deep learning techniques.
- Solid understanding of machine learning algorithms and data engineering concepts.
- Experience with model deployment and production ML systems.
- Strong analytical and problem-solving skills.

#### Benefits
- Competitive salary package.
- Hybrid work model.
- Opportunity to work on advanced AI and machine learning projects.
- Collaborative and innovation-focused work environment.
- Professional growth and learning opportunities.

AI Innovators is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "DevOps Central",
    experience: "4-6 years",
    role: "DevOps Engineer",
    jobType: JobType.FULL_TIME,
    location: "Noida",
    jobMode: JobMode.REMOTE,
    salary: 1200000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Jenkins", "CI/CD", "Kubernetes", "AWS"],
    openings: 3,
    description: `
    #### About DevOps Central
DevOps Central is a technology-focused company dedicated to improving software delivery through automation, scalability, and reliability. We help teams build efficient CI/CD pipelines and cloud-native solutions using modern DevOps practices.

#### Job Description
We are hiring an experienced **DevOps Engineer** to automate, manage, and improve software deployment processes. You will work with cloud infrastructure and container orchestration tools to support continuous integration and delivery in a fully remote environment.

#### Key Responsibilities
- Design, implement, and maintain CI/CD pipelines using Jenkins.
- Automate deployment and infrastructure processes to improve reliability and speed.
- Manage and orchestrate containerized applications using Kubernetes.
- Deploy and maintain cloud infrastructure on AWS.
- Monitor system performance and ensure high availability.
- Collaborate with development teams to support release management.
- Troubleshoot and resolve deployment and infrastructure issues.

#### Qualifications
- Bachelor’s degree in Computer Science, Engineering, or a related field.
- 4–6 years of experience in DevOps or cloud engineering roles.
- Strong experience with Jenkins and CI/CD pipelines.
- Hands-on experience with Kubernetes and containerization concepts.
- Experience working with AWS cloud services.
- Understanding of infrastructure automation and monitoring tools.
- Strong problem-solving and troubleshooting skills.

#### Benefits
- Competitive salary package.
- Fully remote work model.
- Opportunity to work on modern DevOps and cloud technologies.
- Collaborative and growth-oriented team environment.
- Career development and learning opportunities.

DevOps Central is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "Flipkart",
    experience: "3-5 years",
    role: "Backend Developer",
    jobType: JobType.FULL_TIME,
    location: "Bengaluru",
    jobMode: JobMode.HYBRID,
    salary: 1150000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Node.js", "Express.js", "MongoDB", "Redis"],
    openings: 2,
    description: `
    #### About Flipkart
Flipkart is one of India’s leading e-commerce platforms, building scalable and high-performance systems that serve millions of customers every day. We focus on innovation, reliability, and engineering excellence to deliver seamless digital experiences.

#### Job Description
We are hiring a skilled **Backend Developer** to develop and maintain backend APIs and services. You will work on scalable systems, data storage, and performance optimization in a hybrid work environment based in Bengaluru.

#### Key Responsibilities
- Design, develop, and maintain backend APIs using Node.js and Express.js.
- Build and manage data storage solutions using MongoDB and Redis.
- Ensure high performance, scalability, and security of backend services.
- Integrate third-party services and internal APIs.
- Optimize applications for speed and efficiency.
- Debug, troubleshoot, and resolve backend issues.
- Collaborate with frontend, DevOps, and product teams.

#### Qualifications
- Bachelor’s degree in Computer Science or a related field.
- 3–5 years of experience in backend development.
- Strong proficiency in Node.js and Express.js.
- Hands-on experience with MongoDB and Redis.
- Understanding of RESTful APIs and backend architecture.
- Experience with performance tuning and scalability.
- Strong problem-solving and debugging skills.

#### Benefits
- Competitive salary package.
- Hybrid work model.
- Opportunity to work on large-scale backend systems.
- Collaborative and fast-paced work environment.
- Professional growth and learning opportunities.

Flipkart is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
  {
    companyLogo: "",
    companyName: "TechOps",
    experience: "2-4 years",
    role: "Full-Stack Developer",
    jobType: JobType.FULL_TIME,
    location: "Bengaluru",
    jobMode: JobMode.ONSITE,
    salary: 700000,
    currency: Currency.INR,
    jobStatus: JobStatus.OPEN,
    skills: ["Troubleshooting", "Networking", "Windows OS"],
    openings: 5,
    description: `
    #### About TechOps
TechOps is a technology services company focused on ensuring smooth IT operations and reliable technical support for businesses. We help organizations maintain stable systems by quickly resolving issues and improving IT efficiency.

#### Job Description
We are hiring a **Full-Stack Developer** to provide technical support and resolve IT-related issues across systems and networks. In this role, you will troubleshoot problems, support end users, and ensure stable day-to-day IT operations in an onsite role based in Bengaluru.

#### Key Responsibilities
- Provide technical support to users and resolve hardware and software issues.
- Troubleshoot system, network, and connectivity problems.
- Support and maintain Windows OS environments.
- Identify root causes of IT issues and implement effective solutions.
- Escalate complex issues to appropriate teams when required.
- Maintain documentation for issues, solutions, and IT procedures.
- Ensure minimal downtime and smooth IT operations.

#### Qualifications
- Bachelor’s degree in Computer Science, IT, or a related field.
- 2–4 years of experience in technical support or IT operations.
- Strong troubleshooting and problem-solving skills.
- Basic knowledge of networking concepts.
- Hands-on experience with Windows OS.
- Good communication and interpersonal skills.

#### Benefits
- Competitive salary package.
- Full-time, onsite role in Bengaluru.
- Opportunity to work in a fast-paced IT environment.
- Collaborative and supportive team culture.
- Career growth and learning opportunities.

TechOps is an equal opportunity employer committed to diversity and inclusion.
    `,
  },
];
