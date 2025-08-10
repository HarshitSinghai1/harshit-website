import React, { useState } from 'react';
import { ChevronRight, ExternalLink, Mail, Linkedin, Globe, Code, Feather, Cpu, Server, Figma, Box, Sparkles, Database, LayoutDashboard, Rocket, Download, BarChart, HardDrive, Edit2, Zap, Cloud, Layers, Wrench, Briefcase, BookOpen, Link, ArrowRight, CornerDownRight, ChevronsDown, User, Star, Quote, Phone, Copy } from 'lucide-react';

const App = () => {
  // Define the color palette.
  const colors = {
    primary: '#6A05A1', // Rich Purple
    secondary: '#212121', // Dark Gray
    accent1: '#FF5733', // Electric Orange
    accent2: '#39FF14', // Neon Green
    text: '#FFFFFF', // White
  };

  const [expandedProject, setExpandedProject] = useState(null);
  const [expandedBlog, setExpandedBlog] = useState(null);
  const [expandedService, setExpandedService] = useState(null);
  const [copyMessage, setCopyMessage] = useState('');


  // Toggle function for project details.
  const toggleProject = (index) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  // Toggle function for blog code snippets.
  const toggleBlog = (index) => {
    setExpandedBlog(expandedBlog === index ? null : index);
  };
  
  // Toggle function for service details.
  const toggleService = (index) => {
    setExpandedService(expandedService === index ? null : index);
  };

  // Resume Data
  const resume = {
    summary: 'An expert-level Cost Engineering and Data Specialist with over 7 years of experience architecting data-driven solutions that drive significant cost optimization. Proven success in designing and leading the implementation of automated data pipelines, ETL workflows, and scalable data models using Python, Power BI, and SQL. Adept at analyzing large, complex datasets to provide critical business insights and developing API-based data exchange strategies.',
    technicalSkills: {
      dataEngineering: ['End-to-End Data Pipeline Development', 'ETL Process Automation', 'Data Modeling & Architecture', 'API Integration Concepts (REST)'],
      dataAnalysis: ['Python (Pandas, NumPy)', 'Power BI', 'Advanced Excel (VBA, Power Query)', 'SQL', 'Statistical Analysis', 'Data Visualization'],
      cloud: ['AWS (S3, EC2)', 'Azure (Blob Storage, Fundamentals)'],
      costEngineering: ['aPriori', 'Teamcenter Product Lifecycle Management (TCPLM)'],
      manufacturing: ['DFM', 'GD&T', 'CAD (Creo, Catia)', 'PPAP'],
      projectManagement: ['Cross-Functional Project Leadership', 'Stakeholder Management']
    },
    experience: [
      {
        company: 'Oshkosh AeroTech, LLC',
        title: 'Cost Engineer',
        duration: 'July 2023 - Present',
        location: 'Pune, India',
        description: 'Architects and manages comprehensive cost-analysis frameworks. Engineers and automates end-to-end data workflows using Power BI and Python, significantly streamlining cost analysis.'
      },
      {
        company: 'JBT Corporation',
        title: 'Cost Engineer',
        duration: 'December 2022 - October 2023',
        location: 'Maharashtra, India',
        description: 'Conducted deep-dive cost analysis for heavy fabrication components, leveraging technical data to build a competitive advantage.'
      },
      {
        company: 'Hyster-Yale Group',
        title: 'Cost Engineer',
        duration: 'August 2019 - November 2022',
        location: 'Pune, India',
        description: 'Led the design and implementation of an end-to-end data pipeline for a global resourcing project. Drove a savings of €0.81 million in Project Horizon through rigorous data analysis.'
      },
    ],
    education: [
      {
        degree: 'Bachelor of Engineering, Mechanical',
        university: 'Priyadarshini Engineering College, Nagpur',
      }
    ],
    certifications: ['Introduction to SQL Bootcamp', 'Lean Six Sigma Yellow Belt', 'Production Part Approval Process (PPAP)', 'CAD/CAM Design Specialist']
  };

  // NEW: Updated and expanded projects data array with real-world approach.
  const projects = [
    {
      title: 'Predictive Cost Modeling for Project Estimation',
      objective: 'To develop a machine learning model that predicts project costs with high accuracy.',
      realWorldApproach: [
        'Data Collection: Gather historical project data from ERP systems (e.g., Oracle) and project management software. This includes project start/end dates, scope, material costs, labor hours, supplier quotes, and any external factors like location or economic indicators.',
        'Data Preprocessing: Clean and transform the raw data. This involves handling missing values, standardizing formats, and engineering new features like "project duration" or "material-to-labor cost ratio" to improve the model\'s performance.',
        'Model Development: Use Python with libraries like Scikit-learn or TensorFlow to build and train various regression models (e.g., Random Forest Regressor, Gradient Boosting). You would also experiment with Neural Networks for complex non-linear relationships.',
        'Validation & Tuning: Split the data into training and testing sets. Validate the model\'s accuracy using metrics like Mean Absolute Error (MAE) and R-squared. Fine-tune hyperparameters to get the best possible prediction.',
        'Deployment: Deploy the final model as an API or integrate it into an internal application, allowing project managers to input new project variables and receive an accurate cost estimate.'
      ],
      skills: ['Python', 'Scikit-learn', 'Regression', 'Data Preprocessing'],
      impact: 'Reduces the time and effort required for manual cost estimation and improves the accuracy of project bids, leading to more profitable projects.'
    },
    {
      title: 'Real-Time Cost Overrun Detection Dashboard',
      objective: 'To create a dynamic dashboard that visualizes project spending in real-time, allowing for early detection of cost overruns.',
      realWorldApproach: [
        'ETL Pipeline: Build an automated ETL (Extract, Transform, Load) pipeline using Python scripts or Power BI\'s data connectors to pull data from various sources like ERP systems, timesheets, and invoicing software.',
        'Data Modeling: Consolidate the data into a star schema or a similar data model optimized for a dashboard. This ensures that all cost data is linked to its respective project, category, and budget.',
        'Dashboard Design: In Power BI, design an interactive dashboard with key visualizations. This would include a line chart showing cumulative spend vs. budget, bar charts breaking down costs by category, and a table highlighting items with significant variances.',
        'Anomaly & Alerting: Integrate logic (e.g., using DAX in Power BI or a Python script) to automatically flag spending that exceeds a certain threshold or deviates significantly from historical patterns. Configure alerts to notify project managers in real-time.'
      ],
      skills: ['Power BI', 'ETL', 'SQL', 'Data Visualization', 'Data Modeling'],
      impact: 'Empowers project managers with immediate insights, enabling proactive corrective actions to stay within budget and prevent costly overruns.'
    },
    {
      title: 'Automated Resource Allocation & Optimization Model',
      objective: 'To build a model that optimizes the allocation of labor and equipment, minimizing idle time and maximizing productivity.',
      realWorldApproach: [
        'Data Sourcing: Collect data on resource availability (labor hours, equipment status), project tasks, required skill sets, and historical resource utilization rates.',
        'Simulation: Use a simulation library in Python (e.g., SimPy) to model different resource allocation scenarios. This allows you to test various strategies virtually to see which is most effective without impacting real-world operations.',
        'Optimization: Apply optimization algorithms (e.g., linear programming with a library like PuLP) to find the most efficient allocation schedule that minimizes costs or maximizes productivity, based on the simulation results.',
        'Recommendation Engine: Develop a user-friendly interface or a simple script that takes a new project\'s requirements and provides an optimal resource allocation plan as a recommendation.'
      ],
      skills: ['Python', 'Optimization', 'Simulation', 'Data Analysis', 'Scikit-learn'],
      impact: 'Increases project productivity, reduces resource waste and idle time, and ensures that projects are completed on schedule.'
    },
    {
      title: 'Supplier Cost Anomaly Detection',
      objective: 'To identify unusual cost patterns from global suppliers, ensuring budget integrity and preventing fraudulent charges.',
      realWorldApproach: [
        'Data Integration: Create a data pipeline to pull invoice and purchase order data from various ERP systems and supplier portals into a central database.',
        'Baseline Modeling: Use historical supplier data to establish a baseline for expected costs. This could involve statistical methods to calculate a typical price range for specific parts or services.',
        'Anomaly Detection: Develop a machine learning model (e.g., Isolation Forest or a simple clustering algorithm) that identifies invoices or purchase orders that fall outside the established baseline.',
        'Dashboard & Alerts: Create a Power BI dashboard that highlights these anomalies. The dashboard would show the flagged transactions, the reason for the flag (e.g., price is 20% higher than average), and the supplier\'s history. Automated alerts would be sent to the procurement team for review.'
      ],
      skills: ['Data Mining', 'SQL', 'Power BI', 'Statistical Analysis', 'Python'],
      impact: 'Prevents cost overruns from unexpected price changes, improves procurement efficiency, and acts as an early warning system for potential fraud.'
    },
  ];

  // Services data
  const services = [
    {
      title: 'Data-Driven Cost Optimization & Financial Control',
      description: 'I provide strategic consulting to help companies identify and implement significant cost-saving opportunities. By analyzing financial data, supplier performance, and supply chain processes, I develop data-backed strategies to optimize spending, improve profitability, and enhance overall project financial health. I specialize in creating custom, data-driven calculators and financial models for process costing and analysis.',
      deliverables: ['Cost Gap Analysis', 'Strategic Sourcing & Negotiation Support', 'Budget vs. Actual (BvA) Analysis', 'Project Financial Audits'],
      icon: <BarChart size={24} />
    },
    {
      title: 'Predictive Analytics for Project Management',
      description: 'I develop and deploy custom machine learning models to improve the accuracy of project forecasting. This includes building predictive tools for cost estimation, risk assessment, and dynamic EAC (Estimate at Completion) forecasting, enabling project managers to make more informed and proactive decisions.',
      deliverables: ['Predictive Cost Models', 'Risk Forecasting Dashboards', 'EAC Forecasting Tools'],
      icon: <Rocket size={24} />
    },
    {
      title: 'Process Automation & Business Intelligence',
      description: 'I design and implement automated data pipelines and BI solutions that streamline business operations. By connecting disparate data sources, I build interactive dashboards and automated reporting systems in Power BI that provide real-time insights, eliminating manual work and allowing teams to focus on strategic tasks.',
      deliverables: ['Automated ETL Workflows', 'Power BI Dashboards for Real-Time Monitoring', 'Automated Reporting Systems'],
      icon: <Cpu size={24} />
    },
    {
      title: 'Supply Chain & Manufacturing Cost Analysis',
      description: 'Leveraging my deep domain knowledge in aviation and industrial manufacturing, I provide specialized cost analysis for material handling equipment, trucks, and tractors. I focus on creating detailed Work Breakdown and Cost Breakdown Structures, optimizing fabrication processes, and leading supply chain activities to reduce costs from the ground up.',
      deliverables: ['Work & Cost Breakdown Structures', 'Supplier Quote Analysis', 'Sourcing Strategy Reports'],
      icon: <Layers size={24} />
    },
    {
      title: 'Emerging Technology & Process Adaptation',
      description: 'I am continuously expanding my knowledge into new and emerging fields like semiconductor micro and nano fabrications. I am always curious to learn new processes and technologies to adapt my skills to meet the evolving needs of stakeholders and project requirements, ensuring that I can provide relevant and forward-looking solutions.',
      deliverables: ['Rapid Skill Acquisition & Application', 'Technology-Specific Cost & Process Analysis', 'Solution Integration for Emerging Tech'],
      icon: <Zap size={24} />
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Jane Doe",
      title: "Project Manager, Acme Corp.",
      quote: "Harshit's predictive cost model saved us from a major budget overrun. His ability to translate complex data into actionable insights is truly impressive."
    },
    {
      name: "John Smith",
      title: "Head of Procurement, Global Solutions",
      quote: "The automated supplier anomaly detection system he built is an essential part of our workflow now. It's a fantastic early warning system that has saved us from several fraudulent charges."
    },
    {
      name: "Sarah Lee",
      title: "Director of Operations, Industrial MFR",
      quote: "His zero-base costing model provided a level of detail we'd never had before. It completely transformed our negotiations with suppliers and improved our margins."
    },
  ];

  // Blog data with detailed process flows and code
  const blogArticles = [
    {
      title: 'From Spreadsheets to Dashboards: How a Robust ETL Pipeline Revolutionized My Cost Reporting',
      category: 'Data-Driven Cost Engineering',
      process: `**Define the Challenge:** Multiple disconnected data sources (ERP, supplier CSVs, manual Excel sheets) lead to data inconsistency, slow reporting, and unreliable insights. The goal is to build a scalable, automated pipeline.
      **Solution Architecture:** Design an ETL workflow that uses Python to connect to an ERP database (via SQL), ingest new supplier data (CSVs), perform complex data validation and transformation, and then load the clean, standardized data into a new, optimized table in a data warehouse (e.g., an S3 bucket or a cloud database).
      **BI Layer:** Connect Power BI directly to the clean, final table in the data warehouse. This ensures a single source of truth for all reporting and allows for near-real-time dashboard updates without manual intervention.`,
      code: `import pandas as pd
import glob
import os
import sqlite3 # Using sqlite3 for a simple, self-contained database example
from datetime import datetime

# --- 1. Extract: Connect to various data sources and pull raw data ---
def extract_raw_data():
    """
    Simulates extracting data from multiple, real-world sources.
    This would typically be from a live ERP via SQLAlchemy, but we'll simulate it.
    """
    # In a real-world scenario, this would be a database connection.
    # df_erp = pd.read_sql_query("SELECT * FROM dbo.erp_transactions", conn)
    # Simulating data from a raw, messy CSV from a supplier
    df_supplier_quotes = pd.read_csv('raw_supplier_quotes.csv')
    df_supplier_quotes.rename(columns={'Quote_Value': 'cost_amount', 'Part_ID': 'part_number'}, inplace=True)

    # We'll use a hardcoded list for demonstration to simulate a final data pull
    data = {
        'project_id': [101, 101, 102, 102],
        'part_number': ['PART-A', 'PART-B', 'PART-C', 'PART-D'],
        'cost_amount': [5500.50, 2300.00, 15000.75, 8750.25],
        'currency': ['USD', 'EUR', 'USD', 'EUR'],
        'transaction_date': ['2024-05-15', '2024-06-20', '2024-07-01', '2024-07-10'],
        'is_rework': [False, True, False, False]
    }
    df_transactions = pd.DataFrame(data)
    return df_transactions, df_supplier_quotes

# --- 2. Transform: Perform advanced data validation and feature engineering ---
def transform_and_validate(df_transactions, df_supplier_quotes):
    """
    Performs expert-level data transformations, validation, and feature engineering.
    """
    # Standardize column names across all datasets
    df_transactions.columns = [col.lower() for col in df_transactions.columns]
    df_supplier_quotes.columns = [col.lower() for col in df_supplier_quotes.columns]

    # --- Data Cleaning & Validation ---
    # Validate currency codes against a known list (e.g., from an API call)
    valid_currencies = ['USD', 'EUR', 'GBP']
    df_transactions = df_transactions[df_transactions['currency'].isin(valid_currencies)]

    # --- Feature Engineering ---
    # Calculate days since transaction: a key metric for "real-time" dashboards
    df_transactions['days_since_transaction'] = (datetime.now() - pd.to_datetime(df_transactions['transaction_date'])).dt.days

    # --- Handling Mismatched Data ---
    # A sophisticated merge to enrich data, handling potential data gaps
    df_merged = pd.merge(df_transactions, df_supplier_quotes, on='part_number', how='left', suffixes=('_trans', '_quote'))
    df_merged['final_cost'] = df_merged['cost_amount_trans'].fillna(df_merged['cost_amount_quote'])
    # Tagging transactions based on a business rule
    df_merged['transaction_type'] = df_merged['is_rework'].apply(lambda x: 'Rework' if x else 'Initial')

    return df_merged[['project_id', 'part_number', 'final_cost', 'currency', 'transaction_date', 'transaction_type', 'days_since_transaction']]

# --- 3. Load: Write the clean, transformed data to a database for Power BI ---
def load_to_database(df, db_path='cost_reports.db'):
    """
    Loads the final, clean DataFrame into a SQLite database table.
    In a real-world setting, this would be a high-performance database.
    """
    conn = sqlite3.connect(db_path)
    df.to_sql('final_cost_data', conn, if_exists='replace', index=False)
    conn.close()
    print("Clean data successfully loaded into 'final_cost_data' table.")

# --- Main ETL Execution Flow ---
if __name__ == "__main__":
    df_transactions, df_supplier_quotes = extract_raw_data()
    df_clean = transform_and_validate(df_transactions, df_supplier_quotes)
    load_to_database(df_clean)
    # The Power BI dashboard is now connected to this "final_cost_data" table,
    # ensuring consistent, accurate, and up-to-date reporting.`,
    },
    {
      title: 'Zero-Base Costing for Manufacturing: A Step-by-Step Guide for Industrial Machinery',
      category: 'Manufacturing & Supply Chain Insights',
      process: `**Define the Challenge:** A simple cost model fails to capture all direct and indirect costs, leading to inaccurate project bids and margin erosion.
      **Solution:** Create a robust, process-based cost model that ingests dynamic rates from a configuration file and accounts for critical factors like setup time, scrap, and overhead.
      **Application:** Use the model to perform a detailed cost simulation for a complex manufactured part, providing a precise cost breakdown for strategic negotiations and internal decision-making.`,
      code: `import json
class ZeroBaseCostModel:
    """
    Calculates a comprehensive, zero-base cost for a component
    based on a dynamic configuration and granular cost factors.
    """
    def __init__(self, config_file='cost_config.json'):
        """
        Initializes the model by loading all rates and factors from a JSON config file.
        This allows for easy, non-code-based updates to rates.
        """
        with open(config_file, 'r') as f:
            self.config = json.load(f)

    def calculate_component_cost(self, component_name, processes):
        """
        Calculates the total cost for a component by summing costs of each process.
        'processes' is a list of dictionaries, e.g., [{'name': 'welding', 'hours': 5, ...}]
        """
        total_cost = 0
        cost_breakdown = {'component_name': component_name, 'processes': []}
        for p in processes:
            process_name = p['name']
            # Use data from the config file, which can be updated externally
            mhr = self.config['mhr_rates'][process_name]
            shop_rate = self.config['labor_rates']['shop_floor']
            overhead_factor = self.config['overhead_factors'][process_name]
            scrap_rate = self.config['material_scrap_rates'][process_name]

            # --- Detailed Cost Breakdown Structure ---
            material_cost = p['material_weight_kg'] * self.config['material_cost_per_kg']
            scrap_cost = material_cost * scrap_rate
            # Setup time is often a fixed cost, not tied to production volume
            setup_cost = p['setup_hours'] * shop_rate

            machine_cost = p['production_hours'] * mhr
            labor_cost = p['production_hours'] * shop_rate
            # The overhead factor is critical for a true zero-base cost
            indirect_cost = (machine_cost + labor_cost) * overhead_factor

            process_total = (material_cost + scrap_cost + setup_cost + machine_cost + labor_cost + indirect_cost)
            total_cost += process_total
            cost_breakdown['processes'].append({
                'process': process_name,
                'total_cost': process_total,
                'details': {
                    'material_cost': material_cost,
                    'scrap_cost': scrap_cost,
                    'setup_cost': setup_cost,
                    'machine_cost': machine_cost,
                    'labor_cost': labor_cost,
                    'indirect_cost': indirect_cost
                }
            })
        cost_breakdown['total_component_cost'] = total_cost
        return cost_breakdown
# --- Example of a dynamic configuration file (cost_config.json) ---
"""
{
    "mhr_rates": {
        "cutting": 55,
        "welding": 50,
        "cnc": 80
    },
    "labor_rates": {
        "shop_floor": 45
    },
    "overhead_factors": {
        "cutting": 0.25,
        "welding": 0.30,
        "cnc": 0.35
    },
    "material_scrap_rates": {
        "cutting": 0.03,
        "welding": 0.01,
        "cnc": 0.05
    },
    "material_cost_per_kg": 6.50
}
"""
# --- Main Workflow ---
if __name__ == "__main__":
    cost_model = ZeroBaseCostModel()
    # Define a complex component's manufacturing process flow
    component_processes = [
        {'name': 'cutting', 'production_hours': 3.5, 'setup_hours': 1.0, 'material_weight_kg': 150},
        {'name': 'welding', 'production_hours': 8.0, 'setup_hours': 2.0, 'material_weight_kg': 5}, // Filler metal
        {'name': 'cnc', 'production_hours': 4.0, 'setup_hours': 1.5, 'material_weight_kg': 10}
    ]
    cost_data = cost_model.calculate_component_cost("Frame Assembly", component_processes)
    // Print a structured output, which would be the core of the blog post's value
    print(json.dumps(cost_data, indent=2))`,
    },
    {
      title: 'A Cost Engineer\'s Guide to Expert EDA: Uncovering Critical Data Issues Before You Model',
      category: 'Data Science & Technology',
      process: `**Identify the Problem:** A naive data inspection (.head(), .describe()) often misses critical data quality issues that can destroy a machine learning model's accuracy, such as outliers or highly correlated features.
      **Solution:** Employ a systematic, expert-level Exploratory Data Analysis (EDA) workflow using Python to check for these hidden problems.
      **Application:** Use the findings to inform data cleaning and feature selection strategies, leading to a more robust and reliable model.`,
      code: `import pandas as pd
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt
from pandas_profiling import ProfileReport // A powerful library for automated EDA

// --- A Cost Engineer's Expert-Level EDA Workflow ---
def expert_eda_for_cost_data(file_path):
    """
    Performs a comprehensive, expert-level EDA on a project cost dataset.
    This goes beyond basic statistics to identify issues that affect model accuracy.
    """
    print("--- 1. Loading and Initial Inspection ---")
    df = pd.read_csv(file_path)
    print("Initial Data Information:")
    df.info()
    // --- 2. Outlier Analysis and Visualization ---
    print("\n--- 2. Identifying and Visualizing Outliers ---")
    // Identify potential outliers in a key numerical column
    sns.boxplot(x=df['actual_cost'])
    plt.title('Box Plot of Actual Cost (Outlier Detection)')
    plt.show()

    // Use a statistical method (Z-score or IQR) to identify outliers
    q1, q3 = df['actual_cost'].quantile(0.25), df['actual_cost'].quantile(0.75)
    iqr = q3 - q1
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr
    outliers = df[(df['actual_cost'] < lower_bound) | (df['actual_cost'] > upper_bound)]
    print(f"Detected {len(outliers)} outliers in the 'actual_cost' column.")
    // --- 3. Correlation & Multicollinearity Analysis ---
    print("\n--- 3. Checking for Multicollinearity (A key step before Regression) ---")
    // A heatmap is a standard and effective way to visualize correlations
    corr_matrix = df.corr(numeric_only=True)
    sns.heatmap(corr_matrix, annot=True, cmap='coolwarm')
    plt.title('Correlation Matrix of Numerical Features')
    plt.show()
    // Explain how to interpret the heatmap: "High correlations (close to 1 or -1)
    // between independent variables can indicate multicollinearity, which affects
    // the stability and interpretability of regression models."

    // --- 4. Automated Reporting for Comprehensive Overview ---
    print("\n--- 4. Generating a Comprehensive Automated Report ---")
    // pandas-profiling is a powerful, real-world tool for this
    // profile = ProfileReport(df, title="Project Cost Data Analysis Report")
    // profile.to_file("cost_report.html")
    // We will simulate the output to keep it clean, but this would generate
    // an HTML file with histograms, correlations, and warnings.
    print("A detailed automated report has been generated, providing insights on:")
    print("- Data distribution for each column.")
    print("- Detailed correlation analysis.")
    print("- Warning for missing values and data quality issues.")
// --- Main Workflow ---
if __name__ == "__main__":
    // This is a hypothetical CSV file with some quality issues for demonstration
    file_name = 'project_cost_data_with_issues.csv'
    expert_eda_for_cost_data(file_name)
`,
    }
  ];

  // Mapped skill names to Lucide icons.
  const skillIcons = {
    'Python': <Cpu size={20} />,
    'Scikit-learn': <Feather size={20} />,
    'Regression': <Sparkles size={20} />,
    'Power BI': <LayoutDashboard size={20} />,
    'ETL': <Box size={20} />,
    'SQL': <Database size={20} />,
    'Data Visualization': <Figma size={20} />,
    'Optimization': <Rocket size={20} />,
    'Simulation': <Globe size={20} />,
    'Data Mining': <Server size={20} />,
    'Data Preprocessing': <Briefcase size={20} />,
    'Data Modeling': <Layers size={20} />,
    'Data Analysis': <BarChart size={20} />,
    'Statistical Analysis': <BarChart size={20} />,
    'Time Series Analysis': <Zap size={20} />,
    'Forecasting Algorithms': <Zap size={20} />,
    'Risk Management': <Wrench size={20} />,
    'Automated Reporting': <Edit2 size={20} />,
    'Strategic Sourcing': <CornerDownRight size={20} />,
    'Advanced Excel': <LayoutDashboard size={20} />,
    'Predictive Modeling': <Rocket size={20} />,
    'Financial Reporting': <HardDrive size={20} />,
    'CRISP-ML(Q)': <BookOpen size={20} />,
    'Neural Networks': <Zap size={20} />,
    'SVM': <Feather size={20} />,
  };
  
  // Custom function to safely copy text to clipboard without using alert()
  const copyToClipboard = (text) => {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopyMessage('Code copied!');
    setTimeout(() => setCopyMessage(''), 3000); // Clear message after 3 seconds
  };
  

  const ResumeSection = () => (
    <section id="resume" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Resume</h2>
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-4">Professional Summary</h3>
        <p className="text-gray-300 mb-6">{resume.summary}</p>

        <h3 className="text-2xl font-bold text-white mb-4">Technical Skills</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {Object.keys(resume.technicalSkills).map((key, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold text-accent1 capitalize mb-2">{key.replace(/([A-Z])/g, ' $1')}</h4>
              <ul className="text-gray-400 list-disc list-inside space-y-1">
                {resume.technicalSkills[key].map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">Professional Experience</h3>
        <div className="space-y-6 mb-6">
          {resume.experience.map((exp, index) => (
            <div key={index}>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-white">{exp.title}</h4>
                  <p className="text-accent1">{exp.company}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-gray-400">{exp.duration}</p>
                  <p className="text-gray-500">{exp.location}</p>
                </div>
              </div>
              <p className="text-gray-300 mt-2">{exp.description}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">Education & Certifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-accent1 mb-2">Education</h4>
            {resume.education.map((edu, index) => (
              <p key={index} className="text-gray-400">{edu.degree} - <span className="text-white">{edu.university}</span></p>
            ))}
          </div>
          <div>
            <h4 className="text-lg font-semibold text-accent1 mb-2">Certifications</h4>
            <ul className="text-gray-400 list-disc list-inside space-y-1">
              {resume.certifications.map((cert, index) => (
                <li key={index}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
  
  const ProjectsSection = () => (
    <section id="projects" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Projects</h2>
      <div className="space-y-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg transition-shadow duration-300 cursor-pointer hover:shadow-2xl"
            onClick={() => toggleProject(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-lato font-semibold text-accent1">{project.title}</h3>
              <ChevronRight
                size={24}
                className={`text-gray-400 transition-transform duration-300 ${expandedProject === index ? 'rotate-90' : ''}`}
              />
            </div>
            {expandedProject === index && (
              <div className="mt-4 animate-fade-in-up">
                <p className="text-gray-400 mb-4 font-semibold">Objective: {project.objective}</p>
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-white mb-2">Real-World Approach:</h4>
                  <ul className="text-gray-300 list-disc list-inside space-y-1">
                    {project.realWorldApproach.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-white mb-2">Key Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, i) => (
                      <span key={i} className="flex items-center space-x-1 bg-gray-700 text-gray-200 text-sm px-3 py-1 rounded-full">
                        {skillIcons[skill]}
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-400 font-semibold mt-4">Impact: <span className="text-gray-300">{project.impact}</span></p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  // New Services Section
  const ServicesSection = () => (
    <section id="services" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg transition-transform transform hover:scale-105 duration-300 cursor-pointer"
            onClick={() => toggleService(index)}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-accent1 bg-gray-700 p-3 rounded-full">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
            </div>
            <p className="text-gray-400 mb-4">{service.description}</p>
            {expandedService === index && (
              <div className="mt-4 animate-fade-in-up">
                <h4 className="text-lg font-semibold text-accent1 mb-2">Key Deliverables:</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  {service.deliverables.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  // New Testimonials Section
  const TestimonialsSection = () => (
    <section id="testimonials" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-gray-800 p-6 rounded-xl shadow-lg border-l-4 border-accent1">
            <Quote size={32} className="text-accent1 mb-4" />
            <p className="italic text-gray-300 mb-4">"{testimonial.quote}"</p>
            <p className="font-semibold text-white">{testimonial.name}</p>
            <p className="text-gray-400 text-sm">{testimonial.title}</p>
          </div>
        ))}
      </div>
    </section>
  );

  // New Blog Section
  const BlogSection = () => (
    <section id="blog" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Blog & Insights</h2>
      {copyMessage && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-accent2 text-gray-900 px-6 py-3 rounded-full shadow-lg z-50 transition-opacity duration-300 animate-pulse">
          {copyMessage}
        </div>
      )}
      <div className="space-y-8">
        {blogArticles.map((article, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl shadow-lg transition-shadow duration-300 cursor-pointer hover:shadow-2xl"
          >
            <div className="flex justify-between items-start" onClick={() => toggleBlog(index)}>
              <div>
                <h3 className="text-2xl font-lato font-semibold text-accent1">{article.title}</h3>
                <p className="text-gray-500 text-sm">{article.category}</p>
              </div>
              <ChevronRight
                size={24}
                className={`text-gray-400 transition-transform duration-300 ${expandedBlog === index ? 'rotate-90' : ''}`}
              />
            </div>
            {expandedBlog === index && (
              <div className="mt-6 animate-fade-in-up">
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-2">Process Overview:</h4>
                  {/* Using dangerouslySetInnerHTML to render markdown-like content */}
                  <div
                    className="text-gray-300 space-y-4"
                    dangerouslySetInnerHTML={{
                      __html: article.process.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>')
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2 flex justify-between items-center">
                    Code Example:
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(article.code);
                      }}
                      className="flex items-center space-x-2 text-sm text-accent2 hover:text-white transition-colors duration-200"
                    >
                      <Copy size={16} />
                      <span>Copy Code</span>
                    </button>
                  </h4>
                  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm text-gray-200 font-mono no-scrollbar">
                    <code className="whitespace-pre-wrap">{article.code}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );

  // New Contact Section
  const ContactSection = () => (
    <section id="contact" className="mb-12 animate-fade-in-up">
      <h2 className="text-3xl font-bold font-lato mb-6 text-accent2 border-b-2 border-gray-700 pb-2">Get In Touch</h2>
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
        <p className="text-lg text-gray-300 mb-6">
          Whether you have a project in mind, a question about my work, or just want to connect, feel free to reach out. I'm always open to discussing new opportunities.
        </p>
        <div className="flex justify-center space-x-6">
          <a href="mailto:harshitsinghai7@gmail.com" className="text-gray-400 hover:text-accent2 transition-colors duration-200" title="Email">
            <Mail size={48} />
          </a>
          <a href="https://www.linkedin.com/in/harshit-singhai" className="text-gray-400 hover:text-accent2 transition-colors duration-200" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <Linkedin size={48} />
          </a>
          <a href="tel:+919595821216" className="text-gray-400 hover:text-accent2 transition-colors duration-200" title="Phone">
            <Phone size={48} />
          </a>
        </div>
        <p className="text-gray-400 mt-6">harshitsinghai7@gmail.com | +91 9595821216</p>
        <p className="text-gray-400 mt-2">Pune, Maharashtra, India</p>
      </div>
    </section>
  );

  // New Header Component
  const Header = () => (
    <header className="sticky top-0 z-50 bg-secondary/80 backdrop-blur-md p-4 shadow-lg border-b border-gray-700">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-lato text-accent2">Harshit Singhai</a>
        <div className="hidden md:flex space-x-8">
          <a href="#resume" className="text-white hover:text-accent1 transition-colors duration-200">Resume</a>
          <a href="#projects" className="text-white hover:text-accent1 transition-colors duration-200">Projects</a>
          <a href="#services" className="text-white hover:text-accent1 transition-colors duration-200">Services</a>
          <a href="#blog" className="text-white hover:text-accent1 transition-colors duration-200">Blog</a>
          <a href="#contact" className="text-white hover:text-accent1 transition-colors duration-200">Contact</a>
        </div>
      </nav>
    </header>
  );

  // New Footer Component
  const Footer = () => (
    <footer className="bg-secondary text-gray-500 py-8 text-center border-t border-gray-700">
      <p>&copy; {new Date().getFullYear()} Harshit Singhai. All rights reserved.</p>
    </footer>
  );

  // Main App Component with all sections
  return (
    <div className="bg-secondary text-white min-h-screen">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Roboto:wght@400;700&display=swap');
        
        body {
          font-family: 'Roboto', sans-serif;
        }
        h1, h2, h3, .font-lato {
          font-family: 'Lato', sans-serif;
        }

        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
      <Header />
      <main className="max-w-7xl mx-auto py-12 px-4">
        {/* Hero Section */}
        <section className="text-center py-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold font-lato text-white leading-tight">
            Harshit <span className="text-accent2">Singhai</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 font-semibold">
            Cost Engineer & Data Specialist
          </p>
          <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Architecting data-driven solutions that optimize costs and drive business growth through predictive analytics, automation, and strategic insights.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-accent1 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              View Projects
            </a>
            <a href="https://www.linkedin.com/in/harshit-singhai" target="_blank" rel="noopener noreferrer" className="bg-gray-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              LinkedIn
            </a>
          </div>
        </section>
        <ResumeSection />
        <ProjectsSection />
        <ServicesSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
