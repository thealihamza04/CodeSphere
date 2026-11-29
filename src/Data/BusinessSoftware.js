// Software companies run on, with common picks by company size.
// Format: "slug|Acronym (optional)|Full name|Department|Brief|Small|Medium|Large" (tools are comma-separated)
const raw = `
crm|CRM|Customer Relationship Management|Sales & Marketing|Tracks leads, deals and every conversation with a customer.|HubSpot CRM, Zoho CRM, Pipedrive|HubSpot Sales Hub, Freshsales, Zoho CRM Plus|Salesforce Sales Cloud, Microsoft Dynamics 365 Sales, Oracle CX Sales
marketing||Marketing Automation|Sales & Marketing|Sends campaigns, emails and nurture flows automatically.|Mailchimp, Brevo, MailerLite|HubSpot Marketing Hub, ActiveCampaign, Klaviyo|Adobe Marketo Engage, Salesforce Marketing Cloud, Oracle Eloqua
social||Social Media Management|Sales & Marketing|Schedules posts and tracks replies across social networks.|Buffer, Later, Metricool|Hootsuite, Sprout Social, Agorapulse|Sprinklr, Sprout Social, Emplifi
ecommerce||E-commerce Platform|Sales & Marketing|Runs an online store: products, cart, checkout and orders.|Shopify, WooCommerce, Wix|Shopify Plus, BigCommerce|Salesforce Commerce Cloud, Adobe Commerce, SAP Commerce Cloud
pos|POS|Point of Sale|Sales & Marketing|Takes payments and tracks sales in shops and restaurants.|Square, Clover|Lightspeed, Toast|Oracle Simphony, NCR Voyix
surveys||Surveys & Feedback|Sales & Marketing|Collects feedback from customers and employees.|Google Forms, Typeform, Tally|SurveyMonkey, Jotform|Qualtrics, Medallia
erp|ERP|Enterprise Resource Planning|Finance|One system that joins finance, inventory, purchasing and operations.|Odoo, ERPNext, Zoho One|NetSuite, SAP Business One, Microsoft Dynamics 365 Business Central, Acumatica|SAP S/4HANA, Oracle Fusion Cloud ERP, Microsoft Dynamics 365 Finance
accounting||Accounting|Finance|Keeps the books: invoices, bills, bank feeds and reports.|QuickBooks Online, Xero, FreshBooks, Wave|Sage Intacct, NetSuite, Zoho Books|SAP S/4HANA Finance, Oracle Fusion Financials, Workday Financials
expense||Expense Management|Finance|Handles company cards, receipts and reimbursements.|Expensify, Zoho Expense|Ramp, Brex, Navan|SAP Concur, Emburse, Coupa
procurement||Procurement|Finance|Manages purchase requests, approvals and suppliers.|Procurify, Precoro|Zip, Procurify, Coupa|SAP Ariba, Coupa, Oracle Procurement
hris|HRIS|HR Information System|HR|The record of every employee: profiles, leave and documents.|BambooHR, Gusto, Zoho People|Rippling, HiBob, Personio|Workday HCM, SAP SuccessFactors, Oracle HCM
payroll||Payroll|HR|Pays salaries and handles tax and deductions.|Gusto, OnPay|Paylocity, Paycom, Deel|ADP, UKG Pro, Workday Payroll
ats|ATS|Applicant Tracking System|HR|Posts jobs and moves candidates through hiring.|Workable, Zoho Recruit, JazzHR|Greenhouse, Lever, Ashby|Workday Recruiting, iCIMS, SAP SuccessFactors Recruiting
performance||Performance Management|HR|Runs reviews, goals and one-on-ones.|15Five, Leapsome|Lattice, Culture Amp, 15Five|Workday, SAP SuccessFactors
lms|LMS|Learning Management System|HR|Hosts training courses and tracks who completed them.|TalentLMS, Trainual|Docebo, 360Learning|Cornerstone, Workday Learning, SAP SuccessFactors Learning
office||Email & Office Suite|Collaboration|Email, calendar, documents and spreadsheets.|Google Workspace, Zoho Workplace|Google Workspace, Microsoft 365|Microsoft 365, Google Workspace Enterprise
chat||Team Chat|Collaboration|Channels and direct messages for day-to-day talk.|Slack, Google Chat|Slack, Microsoft Teams|Microsoft Teams, Slack Enterprise Grid
meetings||Video Meetings|Collaboration|Online calls, webinars and screen sharing.|Google Meet, Zoom|Zoom, Microsoft Teams|Microsoft Teams, Zoom, Webex
projects||Project Management|Collaboration|Plans tasks, owners and deadlines.|Trello, Asana, ClickUp|monday.com, Asana, Wrike|Smartsheet, Planview, Microsoft Project
wiki||Knowledge Base|Collaboration|Where internal docs, processes and how-tos live.|Notion, Google Docs|Confluence, Notion, Guru|Confluence Data Center, SharePoint
files|DMS|File Storage & Sharing|Collaboration|Stores and shares files with access control.|Google Drive, Dropbox|Box, SharePoint|SharePoint, Box Enterprise, OpenText
design||Design Tools|Collaboration|Makes graphics, slides and product designs.|Canva, Figma|Figma, Adobe Creative Cloud|Adobe Creative Cloud, Figma Enterprise
helpdesk||Customer Support Helpdesk|Customer Service|Turns customer emails and chats into tickets.|Freshdesk, Help Scout, Zoho Desk|Zendesk, Intercom, Freshdesk|Salesforce Service Cloud, ServiceNow CSM, Zendesk
itsm|ITSM|IT Service Management|IT & Security|Handles internal IT tickets, assets and changes.|Freshservice, Jira Service Management|Jira Service Management, Freshservice|ServiceNow, BMC Helix, Ivanti
identity|IAM|Identity & Single Sign-On|IT & Security|One login for every app, with access control.|JumpCloud, Google Workspace|Okta, JumpCloud|Okta, Microsoft Entra ID, Ping Identity
passwords||Password Manager|IT & Security|Stores and shares passwords safely.|Bitwarden, 1Password|1Password, Keeper|Keeper, CyberArk
endpoint|EDR|Endpoint Security|IT & Security|Protects laptops and servers from malware and attacks.|Microsoft Defender for Business, Bitdefender GravityZone, Malwarebytes|SentinelOne, Sophos Intercept X|CrowdStrike Falcon, Microsoft Defender for Endpoint, Palo Alto Cortex XDR
mdm|MDM|Device Management|IT & Security|Sets up, updates and locks company laptops and phones.|Jamf Now, Microsoft Intune|Kandji, Jamf Pro, Microsoft Intune|Microsoft Intune, Jamf Pro, Ivanti
backup||Backup & Recovery|IT & Security|Copies data so it can be restored after loss.|Backblaze, Acronis|Veeam, Druva|Veeam, Commvault, Rubrik, Cohesity
grc|GRC|Compliance & Risk|IT & Security|Tracks security controls and audits like SOC 2 and ISO 27001.|Vanta, Drata|Vanta, Drata, Secureframe|ServiceNow GRC, OneTrust, Archer
inventory||Inventory & Supply Chain|Operations|Tracks stock, warehouses and shipments.|Zoho Inventory, inFlow, Sortly|Cin7, Fishbowl, NetSuite|SAP IBP, Oracle SCM Cloud, Blue Yonder, Kinaxis
scheduling||Scheduling|Operations|Lets people book meetings or appointments.|Calendly, Cal.com|Calendly, Chili Piper|Calendly Enterprise, Chili Piper
code||Source Code Hosting|Engineering|Stores code, reviews changes and runs pipelines.|GitHub, GitLab|GitHub Team, GitLab, Bitbucket|GitHub Enterprise, GitLab Ultimate, Azure DevOps
cloud||Cloud Hosting|Engineering|Servers, databases and storage on demand.|DigitalOcean, Vercel, Render|AWS, Google Cloud|AWS, Microsoft Azure, Google Cloud, Oracle Cloud
observability||Monitoring & Observability|Engineering|Logs, metrics and alerts when something breaks.|Sentry, Better Stack, Grafana Cloud|Datadog, New Relic|Datadog, Dynatrace, Splunk
bi|BI|Business Intelligence|Engineering|Dashboards and reports built from company data.|Looker Studio, Metabase, Zoho Analytics|Power BI, Tableau, Looker|Tableau, Power BI, Qlik Sense
esign||E-signature|Legal|Sends documents to be signed online.|Dropbox Sign, PandaDoc|DocuSign, Adobe Acrobat Sign|DocuSign, Adobe Acrobat Sign
clm|CLM|Contract Management|Legal|Drafts, approves and tracks contracts and renewals.|PandaDoc, Juro|Ironclad, Juro|Icertis, DocuSign CLM, Agiloft
`;

const split = (list) => list.split(",").map((t) => t.trim());

const software = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, short, name, department, brief, small, medium, large] = line.split("|");
    return { slug, short, name, department, brief, small: split(small), medium: split(medium), large: split(large) };
  });

export const departments = ["All", ...new Set(software.map((s) => s.department))];

export const sizes = [
  { key: "small", label: "Small", people: "1–50 people" },
  { key: "medium", label: "Medium", people: "50–1,000 people" },
  { key: "large", label: "Large", people: "1,000+ people" },
];

export default software;
