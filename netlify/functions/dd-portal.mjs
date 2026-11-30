// NexaStrategic due diligence portal: connects /review/ to Airtable.
// Netlify Function (v2). Environment variables (Netlify > Site configuration > Environment variables):
//   AIRTABLE_TOKEN  Personal access token with data.records:read and data.records:write on the NexaStrategic base
//   AIRTABLE_BASE   Optional. Defaults to the NexaStrategic base.
// Do not rename the Airtable tables or fields listed below without updating this file.

const PACK = {"title": "Operational, Governance and Compliance Due Diligence", "answers": ["Yes", "Partly", "No", "Not sure", "Not applicable"], "statuses": ["Provided", "To follow", "Not available", "Not applicable"], "suggestedScore": {"Yes": 2, "Partly": 1, "No": 0, "Not sure": 0}, "sections": [{"no": "1", "name": "Corporate and governance", "intro": "Who owns the Company, how it is governed, and how decisions are made and recorded.", "requests": [["1.1", "Group structure chart: every entity, ownership percentages and jurisdiction", "P1"], ["1.2", "Certificate of incorporation, current articles of association and any amendments", "P1"], ["1.3", "Register of members and fully diluted cap table (including options, warrants and convertible instruments)", "P1"], ["1.4", "Shareholders' agreement and any side letters, voting or investment agreements", "P1"], ["1.5", "Companies House filing history and confirmation that officer and PSC details are current, with allotment and share transfer records and copies of all charge instruments", "P1"], ["1.6", "Board and shareholder minutes and written resolutions for the last three years", "P2"], ["1.7", "Delegation of authority or approval matrix, and any board or committee terms of reference", "P2"], ["1.8", "The most recent management or board pack, as presented to leadership", "P1"], ["1.9", "Schedule of related-party arrangements, director loans and declared conflicts", "P1"], ["1.10", "Powers of attorney granted by the Company", "P2"]], "questions": [["Q1.1", "Is the cap table complete and consistent with Companies House filings and the register of members?"], ["Q1.2", "Are the register of members and all Companies House filings up to date, including confirmation statements, PSC information, the registered email address and an appropriate registered office address?"], ["Q1.3", "Do the articles and shareholders' agreement reflect how the Company is run today?"], ["Q1.4", "Does the board or leadership team meet on a set cycle, with minutes and a record of decisions and actions?"], ["Q1.5", "Is there a written delegation of authority for spend, hiring, contracts, pricing and borrowing?"], ["Q1.6", "Are related-party arrangements and director conflicts declared, documented and approved?"], ["Q1.7", "Does leadership receive monthly management information covering finance, operations and people?"], ["Q1.8", "Have all directors and PSCs completed Companies House identity verification?"]], "open": "Describe how a significant decision, such as a senior hire or a new major supplier, is made and approved today."}, {"no": "2", "name": "Commercial contracts", "intro": "The agreements the business depends on and how they are managed.", "requests": [["2.1", "The 10 largest customers by revenue (last full year and year to date), with the governing contract for each", "P1"], ["2.2", "The 10 largest suppliers by spend, with the governing contract for each", "P1"], ["2.3", "Standard terms of business and templates used with customers and suppliers (MSA, SOW, terms and conditions)", "P1"], ["2.4", "Contract register, or a note of where signed contracts are held and who owns them", "P2"], ["2.5", "Contracts with change of control, assignment restrictions, exclusivity, non-compete, most favoured customer or termination for convenience terms", "P1"], ["2.6", "Agreements with agents, introducers, resellers or other intermediaries, with commission arrangements", "P2"], ["2.7", "Guarantees, indemnities or warranties given outside standard terms", "P2"], ["2.8", "Agreements outside the ordinary course of business (joint ventures, partnerships, acquisitions or disposals)", "P2"], ["2.9", "Loan, overdraft, invoice finance and security documents", "P1"], ["2.10", "Any material contract under dispute, renegotiation or notice of termination", "P1"], ["2.11", "Any contacts or arrangements with competitors on pricing, tendering or territories, and trade association memberships", "P2"]], "questions": [["Q2.1", "Are all material customer contracts signed, current and held centrally?"], ["Q2.2", "Are standard customer and supplier terms used, and have they been reviewed in the last two years?"], ["Q2.3", "Have key contracts been reviewed for change of control, exclusivity and termination rights?"], ["Q2.4", "Are contract renewal and notice dates tracked, with a named owner?"], ["Q2.5", "Is there a defined process for contract review, approval, signature and storage?"], ["Q2.6", "Is the Company free of material contract disputes or notices of termination?"]], "open": "Which three contracts would cause the most damage if they ended, and why?"}, {"no": "3", "name": "Intellectual property and technology", "intro": "What the Company owns, the systems it runs on, and who controls them.", "requests": [["3.1", "Schedule of registered IP (trade marks, designs, patents) with registered owner and renewal dates", "P1"], ["3.2", "IP assignment and confidentiality agreements from founders, employees and contractors", "P2"], ["3.3", "Inbound licences for material software and content, including SaaS subscriptions, with annual cost", "P2"], ["3.4", "Licences the Company grants to customers or third parties", "P2"], ["3.5", "Systems inventory: each system's purpose, business owner, admin account holder and renewal date", "P1"], ["3.6", "Details of any proprietary software, its use of open-source components, and who holds the source code", "P2"], ["3.7", "Domain names, website hosting and social media accounts, with the registered account holder for each", "P1"], ["3.8", "Any IP claims made by or against the Company", "P1"]], "questions": [["Q3.1", "Does the Company own the IP it relies on, with written assignments from founders, employees and contractors?"], ["Q3.2", "Are domains, the website, social accounts and software subscriptions registered to the Company?"], ["Q3.3", "Is admin access to every core system held by the Company and by more than one person?"], ["Q3.4", "Is there an up-to-date inventory of systems and software licences?"]], "open": "Which system would stop the business if it were unavailable for a week?"}, {"no": "4", "name": "Regulatory compliance and licences", "intro": "The rules that apply to the business and how it keeps to them.", "requests": [["4.1", "Schedule of licences, registrations, permits and authorisations, with renewal dates and owner", "P1"], ["4.2", "Summary of the regulations that apply to the business and how compliance is monitored", "P2"], ["4.3", "Correspondence with any regulator in the last three years, including inspections, complaints and notices", "P1"], ["4.4", "Health and safety policy (written where five or more employees), risk assessments, RIDDOR reports and accident records for the last three years", "P1"], ["4.5", "Consumer protection, advertising and marketing compliance materials, where the Company sells to consumers", "P2"], ["4.6", "Modern slavery statement, only if the Company or its group has total turnover of £36m or more; otherwise supplier labour standards and supply chain policies", "P2"], ["4.7", "Compliance calendar or register of filing and renewal deadlines", "P2"], ["4.8", "Certifications held (for example ISO standards) and the latest audit reports", "P2"]], "questions": [["Q4.1", "Does the Company hold every licence, registration and permit its activities require?"], ["Q4.2", "Has the Company identified the regulations that apply to it, with a named owner for each?"], ["Q4.3", "Is there a compliance calendar for filings, renewals and reviews?"], ["Q4.4", "Are health and safety duties met (policy, risk assessments, training) for every site and role?"], ["Q4.5", "Has the Company been free of regulatory complaints, inspection findings or enforcement action in the last three years?"]], "open": "Which regulatory change would affect the business most in the next two years?"}, {"no": "5", "name": "Financial crime: bribery, sanctions and fraud", "intro": "How the Company prevents bribery, fraud and dealings with sanctioned parties.", "requests": [["5.1", "Anti-bribery and corruption policy, gifts and hospitality register, and training records", "P2"], ["5.2", "Procedures to prevent the facilitation of tax evasion (Criminal Finances Act 2017) and the Company's fraud prevention controls", "P2"], ["5.3", "Sanctions screening approach for customers, suppliers and intermediaries; details of any dealings with sanctioned countries or persons", "P1"], ["5.4", "Confirmation of whether the Company is within scope of the Money Laundering Regulations 2017 and, if so, its supervisor registration and policies", "P2"], ["5.5", "Whistleblowing policy and a log of reports made in the last three years", "P2"], ["5.6", "Internal or external investigations, self-reports or allegations of misconduct in the last five years", "P1"]], "questions": [["Q5.1", "Does the Company have proportionate procedures to prevent bribery, including controls on gifts and hospitality?"], ["Q5.2", "Has the Company assessed its exposure to the failure to prevent the facilitation of tax evasion offence, and does it have basic fraud prevention controls?"], ["Q5.3", "Are customers, suppliers and intermediaries checked against the UK Sanctions List where relevant?"], ["Q5.4", "Is there a whistleblowing route that staff know about?"], ["Q5.5", "Has the Company been free of allegations, investigations or self-reports of misconduct in the last five years?"]], "open": "Where would a payment, commission or discount be hardest to explain if someone asked?", "cfo": "This section is reviewed and advised on by Ironside Capital Limited, through our CFO adviser Alex Branford. Alex will follow up with you directly on anything in it."}, {"no": "6", "name": "Data protection and information security", "intro": "How the Company handles personal data and protects its systems.", "requests": [["6.1", "ICO data protection fee: reference number, tier and renewal date", "P2"], ["6.2", "Record of processing activities: categories of personal data, purposes and retention periods", "P2"], ["6.3", "Privacy notices for customers, website users and employees, and the cookie notice", "P2"], ["6.4", "Data protection policies and staff training records", "P2"], ["6.5", "List of data processors and the data processing agreements in place", "P2"], ["6.6", "International data transfer mechanisms (for example the IDTA or the UK Addendum to the EU standard contractual clauses)", "P2"], ["6.7", "Logs of personal data breaches, subject access requests and data protection complaints for the last three years, with any ICO notifications", "P1"], ["6.8", "Information security policy, access control rules and the joiners, movers and leavers procedure", "P2"], ["6.9", "Cyber Essentials or other certifications, penetration tests or security assessments in the last three years, with remediation status", "P2"], ["6.10", "Backup and disaster recovery arrangements, and the date of the last restore test", "P2"], ["6.11", "Security incidents, outages or ransomware events in the last three years", "P1"], ["6.12", "Acceptable use policy and AI use policy", "P2"], ["6.13", "Direct marketing consents and approach to PECR compliance", "P2"]], "questions": [["Q6.1", "Has the Company paid the ICO data protection fee, or recorded why it is exempt?"], ["Q6.2", "Is there a current record of the personal data held, why it is held, and for how long?"], ["Q6.3", "Are privacy notices current for customers, website users and staff?"], ["Q6.4", "Are data processing agreements in place with every processor and with clients where required?"], ["Q6.5", "Is there a working process and log for personal data breaches, subject access requests and data protection complaints?"], ["Q6.6", "Is access controlled through individual accounts, multi-factor authentication and prompt removal of leavers?"], ["Q6.7", "Are backups in place, and has a restore been tested in the last 12 months?"], ["Q6.8", "Does the Company hold Cyber Essentials or an equivalent certification?"], ["Q6.9", "Is there a policy governing staff use of AI tools and the data put into them?"]], "open": "What personal or client data would cause the most harm if it were exposed?"}, {"no": "7", "name": "People and employment", "intro": "Employment terms and compliance, structure, and dependence on key people.", "requests": [["7.1", "Organisation chart showing roles and reporting lines", "P1"], ["7.2", "Anonymised employee census: role, department, start date, contract type, hours, salary band, notice period and location", "P1"], ["7.3", "Template employment contracts, and any non-standard contracts for senior staff", "P2"], ["7.4", "Contractor, freelancer and self-employed installer list with agreements, rates and the basis for self-employed status; off-payroll (IR35) status determination statements where the Company is a medium or large client", "P1"], ["7.5", "Employee handbook and HR policies", "P2"], ["7.6", "Right to work check process and evidence of compliant checks for every employee, worker and individual subcontractor", "P1"], ["7.7", "Pension scheme details and auto-enrolment compliance, including the latest declaration or re-declaration of compliance", "P2"], ["7.8", "Bonus, commission, incentive and share option schemes", "P2"], ["7.9", "Retention, change of control, severance or transaction bonus arrangements", "P1"], ["7.10", "Disputes, grievances, disciplinary matters and tribunal claims in the last three years", "P1"], ["7.11", "Leavers in the last 24 months, with any settlement agreements", "P2"], ["7.12", "Key person dependencies: roles where knowledge or relationships sit with one person", "P1"], ["7.13", "Recognition agreements with trade unions or employee representative bodies", "P2"], ["7.14", "Sexual harassment prevention policy, risk assessment and training records, including steps to prevent harassment by customers and other third parties", "P2"], ["7.15", "TUPE transfers into or out of the Company in the last three years, with any inherited liabilities or changes to transferred terms", "P2"]], "questions": [["Q7.1", "Has every employee and worker received a written statement of particulars that reflects their current role and pay?"], ["Q7.2", "Have right to work checks been completed and recorded for every employee and, for engagements from 1 October 2026, every worker and individual subcontractor?"], ["Q7.3", "Are contractors on written agreements, with employment status assessed and, where the Company is a medium or large client, off-payroll (IR35) determinations issued?"], ["Q7.4", "Is there a handbook with the core policies, and do managers apply it consistently?"], ["Q7.5", "Are national minimum wage, holiday pay and pension auto-enrolment duties met and up to date?"], ["Q7.6", "Is there a current organisation chart with defined roles and reporting lines?"], ["Q7.7", "Is the Company free of current employee disputes, grievances or tribunal claims?"], ["Q7.8", "Could the business run normally for a month without its founder or any single individual?"], ["Q7.9", "Has the Company taken and recorded all reasonable steps to prevent sexual harassment of its staff, including by customers and other third parties?"], ["Q7.10", "Has the Company reviewed its contracts, policies and dismissal practices for the Employment Rights Act 2025?"]], "open": "Which roles would be hardest to replace, and what would happen if those people left?"}, {"no": "8", "name": "Operations and delivery", "intro": "How work moves from sale to delivery to invoice, and who owns each step.", "requests": [["8.1", "Overview of the operating model: how work moves from sale to delivery to invoice", "P1"], ["8.2", "Process maps, standard operating procedures and quality controls for core processes", "P2"], ["8.3", "Operational KPIs and the latest dashboard or report (delivery, quality, capacity, customer satisfaction)", "P1"], ["8.4", "Capacity and resourcing plan for the next 12 months", "P2"], ["8.5", "Key supplier and outsourcing dependencies, with contingency arrangements", "P2"], ["8.6", "Customer complaints log, refunds, goodwill payments and remedial work in the last 24 months", "P2"], ["8.7", "Projects or change programmes in progress, with status", "P2"], ["8.8", "Known operational issues or backlogs", "P1"]], "questions": [["Q8.1", "Are core processes from sale to invoice documented and followed?"], ["Q8.2", "Does each core process have a named owner?"], ["Q8.3", "Are operational KPIs tracked and reviewed on a set cycle?"], ["Q8.4", "Is the business free of dependence on a single supplier, platform or customer?"], ["Q8.5", "Is there a resourcing plan for the next 12 months?"], ["Q8.6", "Are customer complaints logged, tracked and reviewed for root causes?"]], "open": "What is the main operational constraint on growth today?"}, {"no": "9", "name": "Financial controls", "intro": "The controls around money, seen from a governance view. Tax is reviewed separately.", "requests": [["9.1", "Statutory accounts for the last three years and the latest management accounts (the copies shared for financial due diligence will do)", "P1"], ["9.2", "Current year budget and the latest budget against actual report", "P2"], ["9.3", "Bank mandates, authorised signatories and payment approval rules", "P1"], ["9.4", "Expense and purchasing policies", "P2"], ["9.5", "Credit control procedure and evidence of monthly aged debt review", "P2"], ["9.6", "Accountant or auditor management letters", "P2"], ["9.7", "Grants or other government support received, with any conditions", "P2"]], "questions": [["Q9.1", "Are management accounts produced within a set number of working days of month end? (State how many.)"], ["Q9.2", "Is there an annual budget, reviewed against actual results at least quarterly?"], ["Q9.3", "Do payments above a set threshold require a second approver?"], ["Q9.4", "Are invoicing and credit control run to a process, with aged debt reviewed monthly?"]], "open": "Which financial number does leadership trust least, and why?", "cfo": "This section is reviewed and advised on by Ironside Capital Limited, through our CFO adviser Alex Branford. Alex will follow up with you directly on anything in it."}, {"no": "10", "name": "Insurance, risk and resilience", "intro": "How the Company identifies risk and would cope with disruption.", "requests": [["10.1", "Insurance schedule: insurer, cover, limits, excess and renewal date for each policy, including the employers' liability certificate", "P1"], ["10.2", "Claims history for the last five years", "P2"], ["10.3", "Risk register and the latest leadership review of it", "P2"], ["10.4", "Business continuity plan (IT disaster recovery is covered at 6.10)", "P2"], ["10.5", "Operational and health and safety incident log for the last three years (security incidents are covered at 6.11)", "P2"]], "questions": [["Q10.1", "Is there a risk register that leadership reviews at least quarterly?"], ["Q10.2", "Is insurance cover reviewed each year against the risks the business carries?"], ["Q10.3", "Is there a business continuity plan covering loss of systems, premises or key people?"], ["Q10.4", "Has the Company been free of significant operational or health and safety incidents in the last three years?"], ["Q10.5", "Will each insurance policy continue after a change of ownership without lapse or insurer consent?"]], "open": "What is the one event that would most damage the business, and how prepared is it?"}, {"no": "11", "name": "Litigation and disputes", "intro": "Claims and proceedings by or against the Company.", "requests": [["11.1", "Current, pending or threatened litigation, arbitration or claims by or against the Company", "P1"], ["11.2", "Claims settled in the last five years, with any continuing obligations", "P2"], ["11.3", "Judgments (including county court judgments), statutory demands, winding up petitions, orders or undertakings affecting the Company", "P1"]], "questions": [["Q11.1", "Is the Company free of current, pending or threatened litigation, arbitration or claims?"]], "open": "Which customer, supplier or employee relationship is most likely to lead to a claim, and why?"}, {"no": "12", "name": "Property and assets", "intro": "Where the Company operates from and what it owns or leases.", "requests": [["12.1", "Leases, licences to occupy and other property documents for every site", "P2"], ["12.2", "Fixed asset register, including equipment and vehicles", "P2"], ["12.3", "Charges, retention of title and hire purchase arrangements over Company assets, reconciled to the Companies House charges register", "P1"]], "questions": [["Q12.1", "Does the Company hold a valid lease or licence for every site it occupies?"]], "open": "Which site or asset would be hardest to replace, and why?"}, {"no": "13", "name": "Ownership transition", "intro": "What a change of ownership depends on.", "requests": [["13.1", "Relationships, accounts and services held personally by founders or sellers rather than by the Company", "P1"], ["13.2", "Services provided by a seller, shareholder or related company that would need a transition arrangement", "P1"], ["13.3", "Third-party consents needed for a change of ownership (landlords, lenders, key customers, licensors)", "P1"], ["13.4", "Key staff whose retention the seller considers critical to completion, with any promises made to them", "P1"], ["13.5", "Knowledge held only by the founder or seller, and any handover plan", "P2"], ["13.6", "Personal guarantees, indemnities or security given by founders or shareholders for Company obligations (leases, finance, supplier credit), with what is needed to release them at completion", "P1"]], "questions": [["Q13.1", "Are all customer, supplier, banking and platform relationships held in the Company's name?"], ["Q13.2", "Is the business free of reliance on services from a seller, shareholder or related company?"], ["Q13.3", "Have the third-party consents needed for a change of ownership been identified?"], ["Q13.4", "Is knowledge held only by the founder or seller written down?"]], "open": "What does the founder or seller do each week that nobody else could do tomorrow?"}, {"no": "14", "name": "Solar installation and sector compliance", "intro": "Certification, consumer protection, grid connection, installation quality and safety.", "requests": [["14.1", "MCS certificate, certification body and scope (solar PV, battery storage, other technologies), whether certified under the legacy scheme or MCS:2025 and the transition date, with the latest surveillance assessment, any non-conformities and evidence of corrective action", "P1"], ["14.2", "Consumer code membership (RECC or HIES), or, if the Company has left its code under MCS:2025, evidence of compliance with the MCS Customer Commitment; with any code or MCS complaints, monitoring findings, sanctions or alternative dispute resolution cases in the last three years", "P1"], ["14.3", "Insurance-backed guarantee or MCS approved financial protection provider, policy terms, and evidence that each installation was registered; deposit and advance payment protection arrangements, with deposit levels compared to code limits", "P1"], ["14.4", "Competent person scheme registrations covering electrical work (Part P) and microgeneration installation, confirming whether they cover structural work; otherwise building control approvals and roof structural assessments", "P1"], ["14.5", "Installation volumes by month for the last 24 months, split by domestic and commercial, PV and battery", "P1"], ["14.6", "Five complete recent installation files chosen by us: survey, design and performance estimate, contract and cancellation paperwork, electrical installation certificate, Building Regulations compliance certificate, commissioning results, DNO notification or approval, MCS certificate, guarantee registration and handover pack", "P1"], ["14.7", "Log of G98 notifications and G99 applications and approvals for the last 24 months, including multiple premises applications and G100 export limitation schemes, with any outstanding or late", "P1"], ["14.8", "Workmanship warranty terms, and a log of warranty claims and callbacks with their cost", "P1"], ["14.9", "Manufacturer and distributor agreements, product warranty terms, and supply chain checks on panels and batteries, including forced labour risk", "P2"], ["14.10", "Subcontractor list (installers, electricians, scaffolders, roofers) with agreements, insurance and evidence of competence", "P1"], ["14.11", "Work at height and electrical safety: method statements, CDM 2015 arrangements (including client duties taken on for domestic clients), training records, incidents and any HSE contact", "P1"], ["14.12", "Customer finance: lenders and brokers used, FCA credit broking permission or appointed representative status (with the principal agreement), commission arrangements, and finance complaints, section 75 claims and Financial Ombudsman cases", "P1"], ["14.13", "Sales process: quote and contract templates, performance estimates and savings claims, sales scripts and incentives, cancellation rights handling (including written requests to start work early), and use of lead generation partners", "P1"], ["14.14", "Customer complaints, chargebacks and review trends for the last 24 months", "P2"], ["14.15", "WEEE and batteries compliance: producer registrations where the Company imports or own-brands panels or batteries, take-back arrangements, waste carrier registration and waste transfer records for end-of-life panels and batteries", "P2"], ["14.16", "Battery storage fire safety: approach to siting and fire protection for domestic batteries against PAS 63100:2024 and the IET Code of Practice for Electrical Energy Storage Systems, with any thermal or fire incidents", "P1"], ["14.17", "Government funded work: TrustMark registration, PAS 2035 compliance, a list of ECO4, Great British Insulation Scheme, Warm Homes and local authority funded installations, and any audit failures, remediation or clawbacks", "P1"], ["14.18", "Regulatory contact log: correspondence with, or action by, Trading Standards, the CMA, the FCA, Ofgem, the Financial Ombudsman, MCS or a consumer code in the last five years", "P1"], ["14.19", "Planning and structural evidence: roof structural assessments, and planning consents or prior approvals where permitted development did not apply", "P2"], ["14.20", "Product recalls, manufacturer safety notices and field safety actions affecting installed panels, inverters or batteries, with traceability of the installed base", "P2"]], "questions": [["Q14.1", "Is MCS certification current for every technology the Company installs, including battery storage, with no open non-conformities?"], ["Q14.2", "Is the Company in good standing with RECC or HIES, or with MCS if it has left its code under MCS:2025, with no current sanctions?"], ["Q14.3", "Is every domestic installation covered by an insurance-backed guarantee or MCS approved financial protection product, with deposits and advance payments protected as required?"], ["Q14.4", "Is every installation notified to or approved by the DNO as required (G98 within 28 days of commissioning, or prior approval for multiple premises; G99 approval before installation)?"], ["Q14.5", "Is an MCS certificate raised within 30 days of commissioning, and a complete handover pack issued, for every installation?"], ["Q14.6", "Are subcontractors vetted for competence, insurance and right to work, and engaged on written agreements?"], ["Q14.7", "Are work at height and electrical safety controlled through method statements, training and supervision?"], ["Q14.8", "Where customers are offered finance, does the Company hold FCA credit broking permission or act as an appointed representative of an authorised principal?"], ["Q14.9", "Are sales practices compliant with consumer law, including Consumer Contracts Regulations cancellation rights and the DMCC Act 2024 unfair commercial practices rules?"], ["Q14.10", "Are warranty claims and callbacks logged, costed and analysed?"], ["Q14.11", "Has the Company completed, or agreed a date with its certification body for, its move to the MCS:2025 scheme?"], ["Q14.12", "Are battery locations and fire protection assessed against PAS 63100:2024 for every domestic battery installation?"], ["Q14.13", "Are all government funded installations delivered under current TrustMark registration and PAS 2035, with no open audit failures or remediation?"], ["Q14.14", "Has the Company been free of contact with, or action from, Trading Standards, the CMA, the FCA, Ofgem, the Financial Ombudsman or MCS in the last five years?"]], "open": "Which part of the installation process most often goes wrong, and what does it cost?"}], "respondent": [{"key": "legalName", "label": "Company legal name", "type": "text"}, {"key": "companyNumber", "label": "Company registration number", "type": "text"}, {"key": "registeredOffice", "label": "Registered office address", "type": "text"}, {"key": "chStatus", "label": "Companies House status", "type": "hidden"}, {"key": "leadName", "label": "Lead respondent name", "type": "text"}, {"key": "leadRole", "label": "Lead respondent role", "type": "text"}, {"key": "leadEmail", "label": "Lead respondent email", "type": "email"}, {"key": "contributors", "label": "Other people who contributed, and to which sections", "type": "long"}, {"key": "summary", "label": "What the business does and for whom (two or three sentences)", "type": "long"}, {"key": "headcount", "label": "Headcount: employees and regular contractors", "type": "text"}, {"key": "revenue", "label": "Revenue for the last full financial year", "type": "choice", "options": ["Under £1m", "£1m to £3m", "£3m to £10m", "£10m to £25m", "Over £25m"]}, {"key": "top3", "label": "Share of revenue from the three largest customers", "type": "choice", "options": ["Under 25%", "25% to 50%", "50% to 75%", "Over 75%"]}, {"key": "issue", "label": "The operational issue taking most of leadership's time today", "type": "long"}]};

const BASE = process.env.AIRTABLE_BASE || "appW06EMIpNUylqOT";
const TOKEN = process.env.AIRTABLE_TOKEN || process.env.WAITLIST_AIRTABLE_PAT || process.env.AIRTABLE_PAT;
const T = { companies: "DD Companies", requests: "DD Requests", responses: "DD Responses", followups: "DD Follow-ups", invites: "DD Invites" };
const TESTED = {"Q1.1": "1.3, 1.4; Companies House: confirmation statement shareholders", "Q1.2": "1.3, 1.5; Companies House: filing history, overdue flags, registered office", "Q1.3": "1.2, 1.4, 1.6; Call: how decisions are really made", "Q1.4": "1.6, 1.8", "Q1.5": "1.7, 9.3; Sample: one large payment and one contract, who approved", "Q1.6": "1.9, 13.2; Companies House: directors' other appointments", "Q1.7": "1.8, 8.3, 9.2", "Q1.8": "1.5; Companies House: officer and PSC verification status", "Q2.1": "2.1, 2.4; Sample: three signed customer contracts", "Q2.2": "2.3, 14.13", "Q2.3": "2.5, 13.3", "Q2.4": "2.4, 3.3", "Q2.5": "2.4", "Q2.6": "2.10, 11.1", "Q3.1": "3.1, 3.2, 3.8; IPO: trade mark register", "Q3.2": "3.7, 13.1; Domain WHOIS where public", "Q3.3": "3.5, 6.8", "Q3.4": "3.5, 3.3", "Q4.1": "4.1, 14.1, 14.4, 14.12, 14.15; MCS, competent person scheme, FCA, waste carrier registers", "Q4.2": "4.2, 4.7", "Q4.3": "4.7", "Q4.4": "4.4, 14.11; HSE enforcement register", "Q4.5": "4.3, 14.18; HSE register, FCA register, Trading Standards news, CMA cases", "Q5.1": "5.1, 2.6", "Q5.2": "5.2, 9.3", "Q5.3": "5.3; UK Sanctions List: spot check top suppliers and any overseas parties", "Q5.4": "5.5, 7.5", "Q5.5": "5.6", "Q6.1": "6.1; ICO register of fee payers", "Q6.2": "6.2", "Q6.3": "6.3; Website: privacy and cookie notice", "Q6.4": "6.5", "Q6.5": "6.7", "Q6.6": "6.8, 3.5", "Q6.7": "6.10", "Q6.8": "6.9; IASME certificate search", "Q6.9": "6.12", "Q7.1": "7.2, 7.3; Sample: three contracts against the census", "Q7.2": "7.6, 14.10; Sample: three checks, including one subcontractor", "Q7.3": "7.4, 14.10", "Q7.4": "7.5, 7.10", "Q7.5": "7.2, 7.7; The Pensions Regulator: compliance declaration", "Q7.6": "7.1", "Q7.7": "7.10, 7.11, 11.1", "Q7.8": "7.12, 13.5; Call: test with the founder absent", "Q7.9": "7.14", "Q7.10": "7.3, 7.5", "Q8.1": "8.1, 8.2; Installation file walkthrough", "Q8.2": "8.1, 7.1", "Q8.3": "8.3, 1.8", "Q8.4": "2.1, 2.2, 8.5, 14.9; Portal: top three customer share", "Q8.5": "8.4", "Q8.6": "8.6, 14.14; Trustpilot, Google and Checkatrade review trends", "Q9.1": "9.1, 1.8", "Q9.2": "9.2", "Q9.3": "9.3; Sample: two payments above threshold", "Q9.4": "9.5", "Q10.1": "10.3", "Q10.2": "10.1, 10.2", "Q10.3": "10.4, 6.10", "Q10.4": "10.5, 6.11, 14.16; HSE enforcement register", "Q10.5": "10.1, 13.3", "Q11.1": "11.1, 11.2, 11.3; Registry Trust: county court judgments; Gazette: winding up petitions", "Q12.1": "12.1; Land Registry: title for each site", "Q13.1": "13.1, 3.7", "Q13.2": "13.2, 1.9", "Q13.3": "13.3, 2.5, 12.1", "Q13.4": "13.5, 7.12", "Q14.1": "14.1; MCS installer register: status and technologies", "Q14.2": "14.2; RECC and HIES member lists", "Q14.3": "14.3, 14.6; Sample: guarantee registration in each installation file", "Q14.4": "14.6, 14.7; Sample: notification dates against commissioning dates", "Q14.5": "14.6, 14.5; Sample: certificate dates against commissioning dates", "Q14.6": "14.10, 7.6", "Q14.7": "14.11, 4.4; HSE enforcement register", "Q14.8": "14.12; FCA register: permission or appointed representative entry", "Q14.9": "14.13, 14.6, 14.14; Website and advertising: savings claims", "Q14.10": "14.8", "Q14.11": "14.1; MCS installer register", "Q14.12": "14.16, 14.6; Sample: battery location in each battery installation file", "Q14.13": "14.17; TrustMark register", "Q14.14": "14.18, 4.3; FCA, HSE and Financial Ombudsman decision searches"};
const API = "https://api.airtable.com/v0/" + BASE + "/";
const CONTENT = "https://content.airtable.com/v0/" + BASE + "/";

const REQ = new Map();   // "1.1" -> {item, p, sec}
const QS = new Map();    // "Q1.1" -> {q, sec}
for (const s of PACK.sections) {
  for (const [no, item, p] of s.requests) REQ.set(no, { item, p, sec: s.no });
  for (const [no, q] of s.questions) QS.set(no, { q, sec: s.no });
  if (s.open) QS.set("Q" + s.no + ".O", { q: s.open, sec: s.no, open: true });
}
const RESP_KEYS = new Set(PACK.respondent.map(f => f.key));
const RESP_FIELDS = { legalName: "Legal name", companyNumber: "Company number", registeredOffice: "Registered office", chStatus: "Companies House status", leadName: "Contact name", leadRole: "Contact role", leadEmail: "Contact email", contributors: "Contributors", summary: "Business summary", headcount: "Headcount", revenue: "Revenue band", top3: "Top three customer share", issue: "Main operational problem" };

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" } });
// Uploads: only document, spreadsheet, email and image types. The stored content type comes from the extension, never from the browser.
const FILE_TYPES = { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", csv: "text/csv", ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", txt: "text/plain", rtf: "application/rtf", odt: "application/vnd.oasis.opendocument.text", ods: "application/vnd.oasis.opendocument.spreadsheet", odp: "application/vnd.oasis.opendocument.presentation", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", heic: "image/heic", msg: "application/vnd.ms-outlook", eml: "message/rfc822" };
const TYPE_ERR = "This file type can't be uploaded. Use PDF, Word, Excel, PowerPoint, CSV, text, email or image files, or share a link in the note.";
const MAX_FILES_PER_ITEM = 20;
const MAX_REGISTRATIONS = 50;      // per shared link, unless the invite sets "Max companies"
const MAX_REGISTRATIONS_HOUR = 10; // per shared link
function fileMeta(name) {
  const clean = clip(name, 180).replace(/[\\/\u0000-\u001f<>:"|?*]/g, "_").trim() || "document";
  const ext = (clean.split(".").pop() || "").toLowerCase();
  return FILE_TYPES[ext] ? { filename: clean, contentType: FILE_TYPES[ext] } : null;
}
const clip = (v, n = 4000) => (v == null ? "" : String(v)).slice(0, n);
const validCode = c => typeof c === "string" && /^[A-Za-z0-9]{20,40}$/.test(c);
const validRec = r => typeof r === "string" && /^rec[A-Za-z0-9]{14}$/.test(r);

async function at(path, opts = {}) {
  const r = await fetch(API + path, { ...opts, headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json", ...(opts.headers || {}) } });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Airtable " + r.status + ": " + JSON.stringify(body.error || body).slice(0, 300));
  return body;
}
async function listAll(table, formula) {
  const out = []; let offset;
  do {
    const q = new URLSearchParams({ filterByFormula: formula, pageSize: "100" });
    if (offset) q.set("offset", offset);
    const p = await at(encodeURIComponent(table) + "?" + q.toString());
    out.push(...(p.records || [])); offset = p.offset;
  } while (offset);
  return out;
}
// Shared entry links: one link per invite, any company can register through it and get its own private pack.
const fq = v => String(v || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
const newCode = () => { const a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"; const b = crypto.getRandomValues(new Uint8Array(24)); let s = ""; for (const x of b) s += a[x % a.length]; return s; };
function workingDays(n) { const d = new Date(); let added = 0; while (added < n) { d.setUTCDate(d.getUTCDate() + 1); const w = d.getUTCDay(); if (w !== 0 && w !== 6) added++; } return d.toISOString().slice(0, 10); }
async function findInvite(code) {
  if (!validCode(code)) return null;
  const recs = await listAll(T.invites, `AND({Active}, {Invite code}='${code}')`);
  return recs[0] || null;
}
async function onBehalfOf(co) {
  const own = (co.fields["On behalf of"] || "").trim();
  if (own) return own;
  const via = co.fields["Registered via"];
  if (!validCode(via)) return "";
  const recs = await listAll(T.invites, `{Invite code}='${via}'`).catch(() => []);
  return recs[0] ? (recs[0].fields["On behalf of"] || "").trim() : "";
}
// Company lookups are cached for a few minutes in each warm function instance, so a client
// working through the pack does not cost an Airtable call per save. Unknown codes are cached
// too, so repeated requests with a wrong or revoked code do not reach Airtable.
const CO_TTL = 5 * 60 * 1000, MISS_TTL = 10 * 60 * 1000;
const coCache = new Map(), missCache = new Map();
async function findCompany(code, fresh = false) {
  const now = Date.now();
  const hit = coCache.get(code);
  if (!fresh && hit && now - hit.t < CO_TTL) return hit.rec;
  const miss = missCache.get(code);
  if (miss && now - miss < MISS_TTL) return null;
  const recs = await listAll(T.companies, `{Portal code}='${code}'`);
  const rec = recs[0] || null;
  if (rec) { coCache.set(code, { rec, t: now }); missCache.delete(code); }
  else { coCache.delete(code); if (missCache.size > 500) missCache.clear(); missCache.set(code, now); }
  return rec;
}
function cacheCompanyFields(code, fields) {
  const hit = coCache.get(code);
  if (hit) hit.rec = { ...hit.rec, fields: { ...hit.rec.fields, ...fields } };
}
async function upsert(table, records) {
  const out = [];
  for (let i = 0; i < records.length; i += 10) {
    const p = await at(encodeURIComponent(table), { method: "PATCH", body: JSON.stringify({ performUpsert: { fieldsToMergeOn: ["Key"] }, typecast: true, records: records.slice(i, i + 10).map(fields => ({ fields })) }) });
    out.push(...(p.records || []));
  }
  return out;
}
function progress(reqRows, ansRows) {
  let done = 0, total = REQ.size + [...QS.values()].filter(q => !q.open).length;
  for (const r of reqRows) {
    const f = r.fields, st = f["Status"];
    if (!st) continue;
    if (st === "Provided" ? ((f["Files"] || []).length || (f["Client note"] || "").trim()) : st === "To follow" ? f["Expected date"] : (f["Client note"] || "").trim()) done++;
  }
  for (const r of ansRows) {
    const f = r.fields, code = f["Code"], a = f["Client answer"];
    if (!QS.has(code) || QS.get(code).open || !a) continue;
    if (a === "Yes" || (f["Client explanation"] || "").trim()) done++;
  }
  return total ? done / total : 0;
}

async function seed(co, code) {
  const base = { "Company": [co.id], "Company code": code };
  const reqRecs = [...REQ.entries()].map(([no, d]) => ({ ...base, "Key": code + "|" + no, "No.": no, "Section": d.sec, "Item": d.item, "Priority": d.p }));
  const ansRecs = [...QS.entries()].map(([no, d]) => ({ ...base, "Key": code + "|" + no, "Code": no, "Domain": d.sec, "Question": d.q, "Tested by": TESTED[no] || "" }));
  await Promise.all([upsert(T.requests, reqRecs), upsert(T.responses, ansRecs)]);
}
async function followupsFor(code) {
  const recs = await listAll(T.followups, `AND({Send}, FIND('${code}', ARRAYJOIN({Portal code})))`);
  const fresh = recs.filter(r => !r.fields["Status"]).slice(0, 10);
  if (fresh.length) await at(encodeURIComponent(T.followups), { method: "PATCH", body: JSON.stringify({ typecast: true, records: fresh.map(r => ({ id: r.id, fields: { "Status": "Open" } })) }) }).catch(() => {});
  return recs.map(r => ({ id: r.id, no: String(r.fields["No."] || ""), question: r.fields["Question"] || "", related: r.fields["Related item"] || "", answer: r.fields["Client answer"] || "", files: (r.fields["Files"] || []).map(a => ({ name: a.filename })) }))
    .sort((a, b) => Number(a.no) - Number(b.no));
}
async function ownFollowup(id, co) {
  if (!validRec(id)) return null;
  const r = await at(encodeURIComponent(T.followups) + "/" + id).catch(() => null);
  if (!r || !r.fields || !r.fields["Send"] || !(r.fields["Company"] || []).includes(co.id)) return null;
  return r;
}

export default async (req) => {
  if (!TOKEN) return json(500, { error: "The portal is not configured yet." });
  try {
    if (req.method === "GET") {
      const inviteCode = new URL(req.url).searchParams.get("invite");
      if (inviteCode) {
        const inv = await findInvite(inviteCode);
        if (!inv) return json(404, { error: "Not found" });
        return json(200, { invite: { client: inv.fields["Client"] || "", project: inv.fields["Project"] || "", onBehalfOf: inv.fields["On behalf of"] || "" } });
      }
      const code = new URL(req.url).searchParams.get("c");
      if (!validCode(code)) return json(404, { error: "Not found" });
      const co = await findCompany(code, true);
      if (!co) return json(404, { error: "Not found" });
      const f = co.fields;
      let [reqRows, ansRows] = await Promise.all([listAll(T.requests, `{Company code}='${code}'`), listAll(T.responses, `{Company code}='${code}'`)]);
      if (!reqRows.length) {
        await seed(co, code);
        [reqRows, ansRows] = await Promise.all([listAll(T.requests, `{Company code}='${code}'`), listAll(T.responses, `{Company code}='${code}'`)]);
      }
      const [followups, behalf] = await Promise.all([followupsFor(code).catch(e => { console.error(e); return []; }), onBehalfOf(co)]);
      const requests = {}, answers = {}, respondent = {};
      for (const r of reqRows) { const x = r.fields; if (!REQ.has(x["No."])) continue; requests[x["No."]] = { status: x["Status"] || "", date: x["Expected date"] || "", note: x["Client note"] || "", files: (x["Files"] || []).map(a => ({ name: a.filename })) }; }
      for (const r of ansRows) { const x = r.fields; if (!QS.has(x["Code"])) continue; answers[x["Code"]] = { answer: x["Client answer"] || "", explanation: x["Client explanation"] || "" }; }
      for (const [k, fld] of Object.entries(RESP_FIELDS)) if (f[fld]) respondent[k] = f[fld];
      return json(200, {
        company: { onBehalfOf: behalf, name: f["Company"] || "", client: f["Client"] || "", project: f["Project"] || "", p1Due: f["P1 due"] || "", p2Due: f["P2 due"] || "", submitted: !!f["Attested at"], attestedBy: f["Attested by"] || "" },
        respondent, requests, answers, followups
      });
    }
    if (req.method !== "POST") return json(405, { error: "Method not allowed" });
    const body = await req.json().catch(() => null);
    if (body && body.action === "register") {
      if (body.website) return json(400, { error: "Invalid request" }); // honeypot
      const inv = await findInvite(body.invite);
      if (!inv) return json(404, { error: "This link is no longer active. Please ask whoever sent it for a new one." });
      const company = clip(body.company, 200).trim(), name = clip(body.name, 200).trim(), role = clip(body.role, 200).trim();
      const email = clip(body.email, 200).trim().toLowerCase(), number = clip(body.companyNumber, 20).replace(/\s/g, "").toUpperCase();
      if (!company || !name || !role || !email) return json(400, { error: "Please complete every field." });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { error: "Please enter a valid email address." });
      if (number && !/^([0-9]{8}|[A-Z]{2}[0-9]{6})$/.test(number)) return json(400, { error: "A UK company number is 8 characters, for example 01234567 or SC123456. Leave it blank if you are not sure." });
      const ic = inv.fields["Invite code"];
      const cap = Number(inv.fields["Max companies"]) > 0 ? Number(inv.fields["Max companies"]) : MAX_REGISTRATIONS;
      const used = await listAll(T.companies, `{Registered via}='${fq(ic)}'`);
      if (used.length >= cap) return json(429, { error: "This link has reached its limit. Please email milica@nexastrategic.com and we will set up your pack." });
      const hourAgo = Date.now() - 3600 * 1000;
      if (used.filter(r => Date.parse(r.createdTime) > hourAgo).length >= MAX_REGISTRATIONS_HOUR) return json(429, { error: "Too many registrations through this link in the last hour. Please try again later, or email milica@nexastrategic.com." });
      const dupe = await listAll(T.companies, `AND({Registered via}='${fq(ic)}', OR(LOWER({Contact email})='${fq(email)}', LOWER(TRIM({Company}))='${fq(company.toLowerCase())}'${number ? `, {Company number}='${fq(number)}'` : ""}))`);
      if (dupe.length) return json(409, { error: "Your company already has a pack. Use the private link from when you first registered (it is in your browser history), or email milica@nexastrategic.com and we will resend it." });
      const code = newCode();
      const fields = { "Company": company, "Client": inv.fields["Client"] || "", "Project": inv.fields["Project"] || "", "Status": "Invited", "P1 due": workingDays(5), "P2 due": workingDays(10), "Access code": code, "Registered via": ic, "Contact name": name, "Contact role": role, "Contact email": email };
      if (number) fields["Company number"] = number;
      await at(encodeURIComponent(T.companies), { method: "POST", body: JSON.stringify({ typecast: true, fields }) });
      return json(200, { ok: true, code });
    }
    if (!body || !validCode(body.code)) return json(400, { error: "Invalid request" });
    const co = await findCompany(body.code);
    if (!co) return json(404, { error: "Not found" });
    const code = body.code, coName = co.fields["Company"] || code;
    const base = { "Company": [co.id], "Company code": code };

    if (body.action === "save") {
      const reqRecs = [], ansRecs = [];
      for (const r of (body.requests || []).slice(0, 200)) {
        if (!REQ.has(r.no)) continue;
        const d = REQ.get(r.no);
        const st = PACK.statuses.includes(r.status) ? r.status : null;
        const date = /^\d{4}-\d{2}-\d{2}$/.test(r.date || "") ? r.date : null;
        reqRecs.push({ ...base, "Key": code + "|" + r.no, "No.": r.no, "Section": d.sec, "Item": d.item, "Priority": d.p, "Status": st, "Expected date": date, "Client note": clip(r.note, 2000) });
      }
      for (const a of (body.answers || []).slice(0, 200)) {
        if (!QS.has(a.no)) continue;
        const d = QS.get(a.no);
        const ans = PACK.answers.includes(a.answer) ? a.answer : null;
        const sug = ans && ans in PACK.suggestedScore ? PACK.suggestedScore[ans] : null;
        ansRecs.push({ ...base, "Key": code + "|" + a.no, "Code": a.no, "Domain": d.sec, "Question": d.q, "Client answer": d.open ? null : ans, "Suggested score": d.open ? null : sug, "Client explanation": clip(a.explanation, 4000), "Tested by": TESTED[a.no] || "" });
      }
      for (const f of (body.followups || []).slice(0, 50)) {
        const own = await ownFollowup(f.id, co);
        if (!own) continue;
        const answer = clip(f.answer, 6000);
        await at(encodeURIComponent(T.followups) + "/" + f.id, { method: "PATCH", body: JSON.stringify({ typecast: true, fields: { "Client answer": answer, "Answered at": answer.trim() ? new Date().toISOString() : null, "Status": answer.trim() ? "Answered" : "Open" } }) });
      }
      if (reqRecs.length) await upsert(T.requests, reqRecs);
      if (ansRecs.length) await upsert(T.responses, ansRecs);
      const coFields = {};
      if (body.respondent && typeof body.respondent === "object") {
        for (const [k, v] of Object.entries(body.respondent)) if (RESP_KEYS.has(k) && RESP_FIELDS[k]) coFields[RESP_FIELDS[k]] = clip(v, 2000);
      }
      if (reqRecs.length || ansRecs.length) {
        // Progress comes from the page, which applies the same completion rules as progress() below.
        // It is only a display figure, so it is not worth re-reading every row from Airtable on each save.
        const pg = Number(body.progress);
        if (Number.isFinite(pg) && pg >= 0 && pg <= 1) {
          const rounded = Math.round(pg * 100) / 100;
          if (rounded !== Math.round((Number(co.fields["Progress"]) || 0) * 100) / 100) coFields["Progress"] = rounded;
        }
        if (!co.fields["Status"] || co.fields["Status"] === "Invited") coFields["Status"] = "In progress";
      }
      if (Object.keys(coFields).length) {
        await at(encodeURIComponent(T.companies) + "/" + co.id, { method: "PATCH", body: JSON.stringify({ typecast: true, fields: coFields }) });
        cacheCompanyFields(code, coFields);
      }
      return json(200, { ok: true });
    }

    if (body.action === "upload") {
      const data = typeof body.data === "string" ? body.data : "";
      if (!data || data.length > 5.6 * 1024 * 1024) return json(413, { error: "Files must be 4 MB or smaller" });
      const meta = fileMeta(body.filename);
      if (!meta) return json(415, { error: TYPE_ERR });
      if (body.followup) {
        const own = await ownFollowup(body.followup, co);
        if (!own) return json(400, { error: "Unknown follow-up" });
        if ((own.fields["Files"] || []).length >= MAX_FILES_PER_ITEM) return json(429, { error: "This question already has the maximum number of files. Combine them, or share a link in your answer." });
        const r = await fetch(CONTENT + own.id + "/" + encodeURIComponent("Files") + "/uploadAttachment", {
          method: "POST", headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
          body: JSON.stringify({ contentType: meta.contentType, file: data, filename: meta.filename })
        });
        if (!r.ok) throw new Error("Upload " + r.status + ": " + (await r.text()).slice(0, 300));
        if (!own.fields["Status"] || own.fields["Status"] === "Open") await at(encodeURIComponent(T.followups) + "/" + own.id, { method: "PATCH", body: JSON.stringify({ typecast: true, fields: { "Status": "Answered", "Answered at": new Date().toISOString() } }) });
        return json(200, { ok: true });
      }
      if (!REQ.has(body.no)) return json(400, { error: "Unknown request number" });
      const d = REQ.get(body.no);
      const existing = await listAll(T.requests, `{Key}='${code}|${body.no}'`);
      if (existing[0] && (existing[0].fields["Files"] || []).length >= MAX_FILES_PER_ITEM) return json(429, { error: "This item already has the maximum number of files. Combine them, or share a link in the note." });
      const status = existing[0] && existing[0].fields["Status"] ? existing[0].fields["Status"] : "Provided";
      const [rec] = await upsert(T.requests, [{ ...base, "Key": code + "|" + body.no, "No.": body.no, "Section": d.sec, "Item": d.item, "Priority": d.p, "Status": status }]);
      const r = await fetch(CONTENT + rec.id + "/" + encodeURIComponent("Files") + "/uploadAttachment", {
        method: "POST", headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
        body: JSON.stringify({ contentType: meta.contentType, file: data, filename: meta.filename })
      });
      if (!r.ok) throw new Error("Upload " + r.status + ": " + (await r.text()).slice(0, 300));
      return json(200, { ok: true });
    }

    if (body.action === "submit") {
      const name = clip(body.name, 200).trim(), role = clip(body.role, 200).trim();
      if (!name || !role) return json(400, { error: "Name and role are required" });
      const attested = { "Attested by": name, "Attested role": role, "Attested at": new Date().toISOString(), "Status": "Submitted" };
      await at(encodeURIComponent(T.companies) + "/" + co.id, { method: "PATCH", body: JSON.stringify({ typecast: true, fields: attested }) });
      cacheCompanyFields(code, attested);
      return json(200, { ok: true });
    }
    return json(400, { error: "Unknown action" });
  } catch (e) {
    console.error(e);
    return json(502, { error: "Something went wrong saving to our system. Please try again." });
  }
};

