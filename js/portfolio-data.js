
window.PORTFOLIO = {
  name: "Aleem Shoukat",
  title: "Aspiring Data Analyst",
  location: "Attock, Punjab, Pakistan",
  photo: "assets/images/profile.jpeg",
  hero: "I'm Aleem Shoukat, an aspiring Data Analyst focused on SQL, Power BI, Python, and business analytics. I turn raw data into meaningful insights, interactive dashboards, and practical business recommendations.",
  about: [
    "I am a BS Computer Science student at the University of Education, Attock Campus (2023–2027), building a career in Data Analytics and Business Intelligence.",
    "I have practical experience with data cleaning, SQL analysis, dashboards and Python through internships, training and personal projects.",
    "I use AI tools responsibly to speed up analysis, debugging and documentation, and I always check the results myself. My goal is to solve real business problems with data."
  ],
  contact: { email: "aleemshoukat91@gmail.com", github: "https://github.com/aleem-khan123", linkedin: "https://www.linkedin.com/in/aleem-shoukat-9bb3b6356/?isSelfProfile=true", resume: "assets/resume/Aleem-Shoukat-Resume.pdf" },
  contactText: "Open to Data Analyst and BI opportunities, and freelance work in data cleaning, reporting and dashboards.",
  // level: "Proficient" or "Developing" (please confirm these are honest)
  skills: [
    { group: "Data Analysis", items: [["Excel","Proficient"],["Data cleaning","Proficient"],["Exploratory analysis","Proficient"],["KPI analysis","Developing"],["Statistics basics","Developing"]] },
    { group: "Business Intelligence", items: [["Power BI","Proficient"],["Power Query","Proficient"],["DAX","Developing"],["Data modelling","Developing"],["Dashboards","Proficient"]] },
    { group: "Databases", items: [["SQL","Proficient"],["Joins and aggregations","Proficient"],["CTEs","Developing"],["Window functions","Developing"]] },
    { group: "Programming", items: [["Python","Proficient"],["Pandas","Proficient"],["NumPy","Developing"],["Matplotlib / Seaborn","Developing"]] },
    { group: "Data Science", items: [["Preprocessing","Developing"],["Feature engineering","Developing"],["ML fundamentals","Developing"],["Model evaluation","Developing"]] },
    { group: "AI-Assisted Analytics", items: [["AI-assisted SQL and Python","Developing"],["Debugging","Developing"],["Documentation","Developing"]] },
    { group: "Tools", items: [["Jupyter Notebook","Proficient"],["Git and GitHub","Developing"]] }
  ],
  // To add a project: copy one block, change the fields, keep the commas.
  // status: "Completed" | "In progress" | "Planned". Empty links are hidden.
  // Optional case:{} fields: dataset, quality, workflow, implementation, methods, kpis, findings, recommendations, limitations, learned
  projects: [
    { id:"commerce360", title:"Commerce360: Business Performance & Decision Analytics Platform", categories:["Data Analytics","Power BI","SQL","Python"], status:"In progress",
      problem:"Business data is split across sales, customers, products and inventory.", objective:"Bring these areas into one end-to-end analytics project.",
      tools:["SQL","Power BI","Excel / Power Query","Python","AI-assisted workflow"], tasks:["Sales and profitability","Customer behaviour","Product performance","Inventory and operations"],
      outcome:"In progress. Results will be added when the project is finished.", image:"", github:"", demo:"", case:{} },
        { id:"cyclistic", title:"Cyclistic Bike-Share Case Study", categories:["Data Analytics","Python","Power BI"], status:"Completed",
      problem:"How can a bike-share company turn casual riders into annual members?",
      objective:"Compare how members and casual riders use bikes, then suggest ways to grow memberships.",
      tools:["Python","Pandas","Jupyter Notebook","Power BI","Excel"],
      tasks:["Clean 12 months of trip data","Compare rider types","Power BI dashboard","Recommendations"],
      outcome:"Members ride more on weekdays. Casual riders ride longer and more on weekends and near the lakefront.",
      image:"assets/projects/cyclistic.png", github:"https://github.com/aleem-khan123/cyclistic-bike-share-case-study", demo:"",
      case:{
        dataset:"12 months of public Cyclistic (Divvy) trip data, from April 2020 to March 2021. The 12 monthly files were checked, matched in format, and joined into one dataset.",
        quality:"Some records had missing values, and some had missing station or location details. Station ID columns had different data types across months, so I made them the same before joining. I also checked for duplicate ride IDs.",
        workflow:"I followed the Google Data Analytics steps: Ask, Prepare, Process, Analyze, Share and Act. I cleaned the data with Python and Pandas in Jupyter Notebook, then built dashboards in Power BI.",
        implementation:"Checked column names and data types for all 12 files, handled missing values, and combined the files. Created new columns for ride duration, day of week, month and start hour. Charts were made with Matplotlib, and the dashboard was built in Power BI.",
        methods:"Compared members and casual riders by ride count, ride duration, day of week, month, hour of day, bike type, and start and end stations, including location patterns.",
        kpis:"Share of rides by rider type, average ride duration, rides by day, month and hour, rides by bike type, and the most used start and end stations.",
        findings:"Members made about 59% of rides and casual riders about 41%. Casual riders took longer rides on average. Members rode more on weekdays and in the morning and evening. Casual riders rode more on weekends and in the afternoon and evening. Riding was highest from July to October and lowest in winter. Members rode more around downtown and business areas, while casual riders rode more around tourist and lakefront areas.",
        recommendations:"1) Offer membership promotions to casual riders on weekends and in busy seasons. 2) Market near tourist and lakefront places where casual riders are active. 3) Show annual membership as an easy choice for people who ride often for transport. 4) Improve bike and station availability during busy times.",
        limitations:"The data covers only one 12-month period. It has no customer age, job or other personal details. It shows how people ride, but not why a casual rider does not become a member. Some records have missing station or location information.",
        learned:"I practised a full analysis from start to finish: preparing and cleaning data, analysing it, building a dashboard, and turning the findings into clear business advice."
      } },
        { id:"fraud", title:"Credit Card Fraud Detection", categories:["Data Science","Python"], status:"Completed",
      problem:"Fraud is very rare, so the data is heavily imbalanced and hard to learn from.",
      objective:"Build and compare models that find fraudulent card transactions.",
      tools:["Python","Scikit-learn","Random Forest","Logistic Regression","SMOTE","Streamlit"],
      tasks:["Data cleaning","Imbalanced data handling","Model comparison","Streamlit dashboard"],
      outcome:"Random Forest was the best model: 94.12% precision, 81.63% recall and 96.30% ROC-AUC.",
      image:"assets/projects/credit-card-fraud.png", github:"https://github.com/aleem-khan123/credit-card-fraud-detection-ml", demo:"",
      case:{
        dataset:"credit card transactions file (creditcard.csv) with 284,807 records and 30 features. The target column is Class: 0 means legitimate (284,315 records) and 1 means fraud (492 records).",
        quality:"Fraud is only a tiny part of all transactions, so the classes are very imbalanced. I also checked for missing values and duplicate records, and removed the duplicates.",
        workflow:"Understand the data, clean it, explore it, split it into train and test sets, train three models, compare them with the right metrics, and show the results in a Streamlit dashboard.",
        implementation:"Separated the features from the target and used a stratified train-test split, so both sets keep the same fraud share. Trained Logistic Regression as a baseline, then Random Forest, then Random Forest with SMOTE. Built a Streamlit dashboard with a model comparison, confusion matrix and ROC curve.",
        methods:"Classification with Logistic Regression and Random Forest. SMOTE creates extra examples of the rare fraud class before training. Models were judged with precision, recall and ROC-AUC, not plain accuracy, because accuracy is misleading on imbalanced data.",
        kpis:"Precision: of the transactions flagged as fraud, how many really were fraud. Recall: of all real fraud, how much was caught. ROC-AUC: how well the model separates fraud from legitimate transactions.",
        findings:"Logistic Regression: precision 82.86%, recall 61.05%, ROC-AUC 93.26%. Random Forest: precision 94.12%, recall 81.63%, ROC-AUC 96.30%. Random Forest + SMOTE: precision 89.02%, recall 76.84%, ROC-AUC 96.09%. Random Forest was chosen as the final model. In this project SMOTE did not improve on the plain Random Forest.",
        recommendations:"Use Random Forest as the base model. Before real use, test it on newer data and choose a fraud threshold that fits the cost of missed fraud versus false alarms.",
        limitations:"Recall is 81.63%, so some fraud is still missed. The fraud class is very small (492 cases), so results can change with a different split. I did not tune the models in depth, and the data is a past dataset, not live bank data.",
        learned:"I practised handling imbalanced data, comparing models with precision, recall and ROC-AUC, using SMOTE, and building a Streamlit dashboard."
      } },
        { id:"segmentation", title:"Customer Segmentation (PCA and K-Means)", categories:["Data Science","Python"], status:"Completed",
      problem:"A store has customer data but does not know which customers are alike.",
      objective:"Group customers into 4 types so a business can plan better offers.",
      tools:["Python","Scikit-learn","PCA","K-Means","Streamlit","Tableau"],
      tasks:["Data cleaning and scaling","PCA","K-Means clustering","Customer personas","Streamlit dashboard"],
      outcome:"Found 4 customer groups, from high-value customers to budget-conscious customers.",
      image:"assets/projects/customer-seg.png", github:"https://github.com/aleem-khan123/customer-segmentation-kmeans-pca", demo:"",
      case:{
        dataset:"Mall Customers dataset with 200 records and 5 columns: CustomerID, Gender, Age, Annual Income and Spending Score.",
        quality:"I checked for missing values and duplicate records. I removed CustomerID because it does not describe customer behaviour, and converted Gender to numbers with label encoding.",
        workflow:"Understand the data, preprocess it, explore it with charts, reduce it with PCA, cluster it with K-Means, then turn the clusters into customer personas and show them in a dashboard.",
        implementation:"Scaled the features with StandardScaler. Used PCA to reduce 4 features to 2 components. Built the exploration charts (gender, age, income, spending score and a correlation heatmap) with Matplotlib and Seaborn. Built an interactive Streamlit dashboard and a Tableau view.",
        methods:"Unsupervised machine learning. PCA for fewer dimensions, K-Means for grouping, and the Elbow method and Silhouette score to choose the number of clusters (K = 4).",
        kpis:"Silhouette score and the elbow curve were used to choose K. PCA kept about 60% of the variance with 2 components.",
        findings:"Four groups were found. High-Value Customers (high income, high spending). Conservative Customers (high income, low spending). Budget-Conscious Customers (lower income, lower spending). Young Spenders (moderate income, high spending).",
        recommendations:"Reward and keep the High-Value group. Try offers to move Conservative customers to spend more. Use discounts and promotions for Budget-Conscious customers. Target Young Spenders with new products and trends.",
        limitations:"The dataset is small (200 records) and is a practice dataset, not real company data. Two PCA components keep only about 60% of the information, so some detail is lost.",
        learned:"I practised unsupervised learning, scaling, PCA, choosing the number of clusters, turning clusters into business personas, and building a Streamlit dashboard."
      } },
        { id:"sales-dashboard", title:"Sales Performance Dashboard", categories:["Excel","Data Analytics"], status:"Completed",
      problem:"Managers need a quick way to see how sales are doing.",
      objective:"Build an Excel dashboard that shows sales by month, region and product category.",
      tools:["Excel","Pivot Tables","Slicers"],
      tasks:["Data cleaning","Pivot tables","Interactive dashboard","Month-over-month KPIs"],
      outcome:"A clear dashboard that shows top regions and categories, and sales ups and downs over time.",
      image:"assets/projects/sales-dashboard.png", github:"https://github.com/aleem-khan123/Sales-performance-Dashboard-", demo:"",
      case:{
        dataset:"Superstore Sales dataset from Kaggle. Fields used: Order Date, Region, Product Category, Sales Revenue and Units Sold. This was a task in the Elevvo Pathways Internship 2025.",
        quality:"The raw data had missing values and columns that needed correct formatting. I removed the missing values and fixed the column formats so the data worked in pivot tables.",
        workflow:"Clean the data in Excel, build pivot tables, add charts and KPIs, then add slicers and filters to make the dashboard interactive.",
        implementation:"Built pivot tables for total revenue, units sold and monthly sales trends. Added slicers for Region and Product Category. Built line charts for monthly sales and units sold, and bar or column charts for region and category comparison.",
        methods:"Pivot table summaries, trend analysis over time, comparison across regions and categories, and month-over-month (MoM) change.",
        kpis:"Total sales, total units sold, and MoM change. MoM change shows how sales moved from one month to the next.",
        findings:"Some regions and categories performed much better than others. Monthly sales showed seasonal ups and downs. MoM change made it easy to see growth and decline over time. The dashboard gave quick answers for decision-making.",
        recommendations:"Give more attention to the top regions and categories, and look at the weaker ones to find out why. Plan stock and campaigns around the busy months. (Edit these to match your own report.)",
        limitations:"The Superstore dataset is a sample dataset, not real company data. The dashboard is in Excel, so it does not update by itself when new data arrives.",
        learned:"I learned how to clean data for pivot tables, build an interactive dashboard with slicers, and use KPIs like MoM change to explain business results."
      } },
        { id:"sql-sales", title:"SQL-Based Product Sales Analysis", categories:["SQL","Data Analytics"], status:"Completed",
      problem:"A music store wants to know which tracks, countries and genres bring in the most sales.",
      objective:"Use SQL to answer business questions about top tracks, revenue by country, monthly trends, popular genres and sales reps.",
      tools:["SQL","SQLite","DB Browser for SQLite"],
      tasks:["Top-selling tracks","Revenue by country","Monthly sales trends","Best-selling track per country","Most popular genre","Sales rep revenue"],
      outcome:"Found that a few genres and countries lead sales, sales go up and down by month, and countries like different tracks.",
      image:"assets/projects/sql-sales.png", github:"https://github.com/aleem-khan123/SQL-Based-Analysis-of-Product-Sales-Task-03-Elevvo-Pathways-", demo:"",
      case:{
        dataset:"Chinook sample database (SQLite). Tables used: Invoice, InvoiceLine, Customer, Track, Genre and Employee. This was Task 03 of the Elevvo Pathways Internship 2025.",
        quality:"Not recorded in my project notes. Add any data problems you found here.",
        workflow:"Ran queries in DB Browser for SQLite. Built the queries step by step over 3 days, testing each one against a business question.",
        implementation:"Wrote 6 queries that join up to 4 tables. The repository also has the database file, a Queries.sql file and a PDF report.",
        methods:"JOINs, GROUP BY, ORDER BY, SUM aggregation, LIMIT, and strftime to group sales by month.",
        kpis:"Total quantity sold per track, revenue per country (sum of invoice totals), monthly revenue, and purchases per genre.",
        findings:"A few genres led sales. A few countries brought in most of the revenue. Monthly sales were fairly even with some spikes. Different countries preferred different tracks. The top tracks (for example Balls to the Wall and Snowblind) sold 2 copies each.",
        recommendations:"Focus marketing on the top countries and the leading genres. Look at the months with spikes to learn what caused them. (Edit these to match your own report.)",
        limitations:"Chinook is a small sample database, not real company data. The 'best track per country' query lists all tracks, so only the top row per country is the answer. The sales rep query needs a JOIN fix and a re-check before the ranking is trusted.",
        learned:"I practised JOINs, grouping and aggregation, and learned to turn a business question into a SQL query and test it step by step."
      } }
  ],
    experience: [
    { role:"Data Analyst", org:"TechBridge Innovative Solutions", dates:"Oct 2026 – Present · Contract · Remote",
      text:"Working on data analysis, data-driven insights and business reporting with the team on practical projects." },
    { role:"Trainee, Data Science Internship", org:"Decode Labs", dates:"Jun 2026 – Jul 2026 · Remote",
      text:"Built machine learning projects: Student Performance Predictor, Credit Card Fraud Detection and Customer Segmentation. Used Python, Pandas, EDA, model evaluation, Streamlit and Tableau." },
    { role:"Trainee, Data Analytics Internship", org:"Elevvo Pathways", dates:"Aug 2025 – Sep 2025 · Remote",
      text:"Worked on data analytics projects with data cleaning, visualization, time series analysis, SQL queries and EDA. Used Excel and SQL." },
    { role:"Data Science Intern", org:"Digital Empowerment Network", dates:"Jun 2025 – Sep 2025 · Remote",
      text:"Worked on data preprocessing, visualization, model building and evaluation with Python, Pandas and Scikit-learn." }
  ],
  education: { school:"University of Education, Attock Campus", degree:"BS Computer Science", years:"2023–2027", place:"Attock, Punjab, Pakistan" },
  // add "link" only when verified
  certifications: [
    { name:"Google Data Analytics Professional Certificate", issuer:"Google", link:"" },
    { name:"Python for Data Science, AI & Development", issuer:"IBM", link:"" },
    { name:"Data Analytics Essentials", issuer:"Cisco", link:"" }
  ]
};
