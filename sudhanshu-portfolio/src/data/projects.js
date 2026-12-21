export const projects = [
  {
    title: "OCR KYC Microservice",
    category: "Document AI",
    eyebrow: "OCR · Machine learning · Microservices",
    outcome: "95%+ field extraction accuracy",
    contribution: "OCR pipeline, T5 fine-tuning & Flask integration",
    description: "Extracts structured data from identity documents and returns clean JSON.",
    cardDescription: "An OCR pipeline and fine-tuned T5 model turn identity documents into structured JSON, with asynchronous processing for KYC workflows.",
    technologies: ["Python", "Flask", "T5", "HuggingFace Transformers", "Celery", "Redis", "PostgreSQL", "OCR", "Docker", "Nginx", "AWS S3", "AWS CloudFront"],
    liveLink: "https://ocr.meon.co.in/v1",
    tag: "ML",
    details: {
      problem: "Manual checks of scanned identity and bank documents slowed KYC verification. Downstream services needed consistent fields instead of raw OCR text.",
      contributions: [
        "Built the OCR-based KYC microservice and integrated structured JSON extraction into a Flask API.",
        "Fine-tuned T5 with HuggingFace Transformers on custom Aadhaar and PAN JSONL datasets, using ROUGE and Exact Match evaluation.",
        "Added asynchronous processing with Celery and Redis and deployed the service with Docker behind Nginx."
      ],
      result: "Achieved 95%+ field extraction accuracy and reduced manual KYC verification time by approximately 70%.",
      whatItDoes: "A document-processing microservice that combines OCR with a fine-tuned T5 model to extract structured JSON from scanned identity and bank documents. Celery and Redis support asynchronous processing, while PostgreSQL and AWS support the wider KYC workflow.",
      supportedDocuments: [
        "Aadhaar Card",
        "PAN Card",
        "Passport",
        "Voter ID",
        "Driving Licence",
        "RC (Vehicle Registration Certificate)",
        "Bank Statement",
        "Bank Cheque",
        "Passbook"
      ],
      howItWorks: [
        "Client sends an image or PDF to the API endpoint",
        "OCR engine extracts raw text from the document",
        "Fine-tuned T5 seq2seq ML model processes the raw text",
        "Returns structured JSON with the extracted fields",
        "Regex pipeline acts as fallback for edge cases"
      ],
      keyFeatures: [
        "95%+ field extraction accuracy",
        "Supports images and PDF inputs",
        "Structured JSON output for downstream services",
        "Reduces manual KYC verification time by ~70%",
        "ROUGE and Exact Match evaluation with checkpointing and best-model selection",
        "Asynchronous document processing with Celery and Redis",
        "Dockerized and deployed behind Nginx"
      ]
    }
  },
  {
    title: "eSign Platform",
    category: "Backend & APIs",
    eyebrow: "Digital signing · Secure workflows",
    outcome: "1,000+ document signings per month",
    contribution: "Signing APIs, audit trails & document storage",
    description: "Secure digital signing through API integrations and a dedicated portal.",
    cardDescription: "Digital document signing with OTP authentication, automated expiry reminders, audit trails, and signed-PDF storage on AWS S3.",
    technologies: ["Django", "MySQL", "AWS S3", "AWS EC2", "Webhooks", "Cron Jobs", "Nginx"],
    liveLink: "https://esign.meon.co.in/login",
    details: {
      problem: "Digital signing needed authentication, traceable signing events, and reliable delivery and storage of completed documents.",
      contributions: [
        "Developed the Django signing backend with OTP authentication and audit trail generation.",
        "Implemented signed-PDF storage on AWS S3 and automated expiry reminders with Cron jobs."
      ],
      result: "The platform handles 1,000+ document signings per month with authentication, audit records, and stored signed PDFs.",
      whatItDoes: "A digital signing platform supporting API integration for external applications and a dedicated portal for direct signing. OTP authentication, audit trails, and secure document storage support each workflow.",
      modes: [
        {
          title: "API Integration",
          steps: [
            "External application sends base PDF (as Base64 or bytes) + eSign coordinates via API",
            "Platform generates a unique signing link and returns it to the application",
            "User opens the link and completes eSign (OTP-based)",
            "Signed PDF is stored on AWS S3",
            "The signed document is delivered by email and a webhook callback"
          ]
        },
        {
          title: "Direct UI",
          steps: [
            "User logs into the eSign portal directly",
            "Uploads document and positions the signature field",
            "Completes eSign through OTP authentication",
            "Signed PDF delivered via email and stored on S3"
          ]
        }
      ],
      keyFeatures: [
        "Dual-mode: API integration + Direct UI",
        "OTP-based signing authentication",
        "Webhook callbacks to notify client applications",
        "Automated expiry reminders via Cron Jobs",
        "Signing audit trails",
        "Handles 1,000+ signings/month"
      ]
    }
  },
  {
    title: "ReKYC Platform",
    category: "Backend & APIs",
    eyebrow: "Investor onboarding · Data security",
    outcome: "Encrypted data. Traceable updates.",
    contribution: "Field validation, encryption & audit logging",
    description: "Secure digital updates to investor identity and financial details.",
    cardDescription: "Investor identity and financial-detail updates with field-level validation, AES encryption, verification integrations, and audit logging.",
    technologies: ["Flask", "Django", "REST APIs", "PostgreSQL", "AES Encryption", "AWS S3", "AWS CloudFront", "DigiLocker", "Nginx"],
    liveLink: "https://rekyc.meon.co.in/v1/company/meon_rekyc/modification/login",
    details: {
      problem: "Investors needed to update KYC records digitally while keeping sensitive fields protected and changes traceable.",
      contributions: [
        "Developed backend workflows for KYC updates using Flask/Django services and REST APIs.",
        "Implemented field-level validation, AES encryption for sensitive data, and audit logging."
      ],
      result: "Enabled digital KYC updates with validated fields, protected sensitive data, and records of changes.",
      whatItDoes: "A ReKYC platform that lets investors update personal and financial details digitally. Field-level validation, AES encryption, verification integrations, and audit logging protect the update process.",
      howItWorks: [
        "User logs into the REKYC portal",
        "Existing user details are fetched from the client's Backoffice API",
        "User modifies required fields (name, address, bank details, nominee, etc.)",
        "Address proof is verified through DigiLocker; bank details are validated through Penny Drop",
        "Updated records are sent to the configured client backoffice, exchange, and depository integrations",
        "Changes are recorded in an audit log"
      ],
      keyFeatures: [
        "Field-level validation for KYC updates",
        "DigiLocker integration for address proof verification",
        "Penny Drop for real-time bank account validation",
        "AES encryption for sensitive data",
        "Exchange and depository integrations (BSE, NSE, CDSL, NSDL)",
        "Audit logging for KYC modifications"
      ]
    }
  },
  {
    title: "IPO Management System",
    category: "Backend & APIs",
    eyebrow: "Fintech operations · Scheduled automation",
    outcome: "Off-hours bids queued for scheduled submission",
    contribution: "Bid APIs, scheduling & operational monitoring",
    description: "Capture IPO bids outside market hours and schedule their submission to NSE or BSE.",
    cardDescription: "An IPO bidding platform with scheduled submissions, concurrent multi-user workflows, and real-time operational monitoring.",
    technologies: ["Flask", "APScheduler", "PostgreSQL", "Gunicorn", "AWS EC2", "Nginx"],
    liveLink: "https://ipo.meon.co.in/marfatia",
    details: {
      problem: "Investors needed to enter bids outside market hours, while operators needed to monitor submissions and handle concurrent users.",
      contributions: [
        "Built the Flask IPO bidding backend with PostgreSQL and concurrent multi-user submission support.",
        "Used APScheduler to automate off-hours bid processing, with an admin panel and operational logging."
      ],
      result: "Bids entered outside market hours can be stored and submitted on schedule, with operational monitoring for administrators.",
      whatItDoes: "An IPO bid management platform for NSE and BSE that captures bids outside market hours and schedules submission when the bidding window opens.",
      howItWorks: [
        "User logs in and selects an active IPO",
        "Places a bid (price + quantity) for NSE or BSE",
        "If market is open: Bid is immediately submitted to the exchange",
        "If market is closed: Bid is securely stored in the database",
        "APScheduler runs scheduled submission jobs when the bidding window opens",
        "Admin panel provides real-time bid monitoring"
      ],
      keyFeatures: [
        "Supports both NSE and BSE bid submission",
        "Off-hours bid storage with auto-submission",
        "Pre-bidding support",
        "Concurrent multi-user submissions",
        "Admin panel for real-time monitoring"
      ]
    }
  },
  {
    title: "Account Closure Platform",
    category: "Backend & APIs",
    eyebrow: "Digital operations · Platform engineering",
    outcome: "Digital requests with signed closure documents",
    contribution: "Closure APIs & document-signing integration",
    description: "Digital investment account closure with integrated document signing.",
    cardDescription: "A cloud-based account closure service combining document generation, eSign, and secure storage with support for multiple companies.",
    technologies: ["Flask", "PostgreSQL", "AWS S3", "AWS EC2", "eSign", "Nginx"],
    liveLink: "https://closure.meon.co.in/cloud_closure/closure/ACAgarwal",
    details: {
      problem: "Account closure requests involved account review, form generation, and signing steps that needed to work together in one digital flow.",
      contributions: [
        "Worked on the Flask backend connecting account review, closure-form generation, and eSign.",
        "Integrated signed-document storage on AWS S3 within a workflow supporting multiple companies."
      ],
      result: "Connected the closure request to a signed, stored document that can proceed through the account closure process.",
      whatItDoes: "A cloud-based platform that enables investors to close investment accounts through a digital workflow, combining account review, document generation, eSign, and secure storage.",
      howItWorks: [
        "User logs into the closure portal",
        "Account details are fetched and displayed for review",
        "User initiates the closure request",
        "An account closure form is generated digitally",
        "User completes eSign on the closure form",
        "Signed document is stored securely on AWS S3",
        "The signed request proceeds through the account closure workflow"
      ],
      keyFeatures: [
        "Digital closure-form generation",
        "Integrated document signing with eSign",
        "Multi-company / multi-tenant support",
        "Secure document storage on AWS S3",
        "A consistent workflow from request to signed document"
      ]
    }
  },
  {
    title: "Infrastructure & CI/CD",
    category: "Infrastructure",
    eyebrow: "Service availability · Release automation",
    outcome: "~40% shorter deployment time",
    contribution: "Nginx load balancing, NFS & Bitbucket pipelines",
    description: "Load-balanced services, shared storage, and automated releases.",
    cardDescription: "Production infrastructure with Nginx load balancing, NFS shared storage, and automated build, test, and deployment pipelines.",
    technologies: ["Nginx", "NFS", "Flask", "Docker", "Gunicorn", "Bitbucket Pipelines", "CI/CD"],
    details: {
      problem: "Multiple application servers needed consistent file access and traffic distribution, while manual release steps slowed deployments.",
      contributions: [
        "Configured Nginx load balancing across two Flask servers using Round Robin and Least Connections.",
        "Set up NFS shared storage for consistent static-file delivery.",
        "Built Bitbucket Pipelines workflows to automate build, test, and deployment across staging and production."
      ],
      result: "Reduced deployment time by approximately 40% and per-server load by approximately 50% across the two-server setup.",
      whatItDoes: "Production infrastructure that distributes traffic across two Flask servers, shares files through NFS, and automates builds, tests, and releases to staging and production through Bitbucket Pipelines.",
      keyFeatures: [
        "Nginx reverse proxy with Round Robin + Least Connections algorithms",
        "NFS shared storage for static files across servers",
        "Shared files across application servers",
        "Traffic distribution across two application servers",
        "Approximately 50% less load per application server",
        "Automated staging and production deployments with Bitbucket Pipelines",
        "Approximately 40% shorter deployment time"
      ]
    }
  }
];
