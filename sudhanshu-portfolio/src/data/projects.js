export const projects = [
  {
    title: "OCR KYC Microservice",
    description: "Extracts structured data from identity documents and returns clean JSON.",
    cardDescription: "Fine-tuned T5 seq2seq model extracting structured JSON fields from raw OCR text with 95%+ precision.",
    technologies: ["Flask", "PostgreSQL", "OCR", "T5", "HuggingFace", "Docker", "Nginx", "AWS EC2"],
    liveLink: "https://ocr.meon.co.in/v1",
    tag: "ML",
    details: {
      whatItDoes: "An intelligent OCR-powered microservice that extracts data from scanned images and PDF documents and returns fully structured JSON output — no manual parsing needed by the client.",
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
        "Returns a clean, labeled JSON with all extracted fields",
        "Regex pipeline acts as fallback for edge cases"
      ],
      keyFeatures: [
        "95%+ field extraction accuracy",
        "Supports images and PDF inputs",
        "Returns structured JSON — ready to use directly",
        "Reduces manual KYC verification time by ~70%",
        "Dockerized and deployed behind Nginx"
      ]
    }
  },
  {
    title: "eSign Platform",
    description: "Legally compliant digital signing via API integration or direct UI.",
    cardDescription: "Legally compliant signing platform with OTP auth, automated expiry reminders, and full audit trail.",
    technologies: ["Django", "MySQL", "AWS S3", "AWS EC2", "Webhooks", "Cron Jobs", "Nginx"],
    liveLink: "https://esign.meon.co.in/login",
    details: {
      whatItDoes: "A legally compliant eSign platform with two modes — API-based integration for third-party apps and a direct UI for manual signing.",
      modes: [
        {
          title: "API Integration",
          steps: [
            "External application sends base PDF (as Base64 or bytes) + eSign coordinates via API",
            "Platform generates a unique signing link and returns it to the application",
            "User opens the link and completes eSign (OTP-based)",
            "Signed PDF is stored on AWS S3",
            "Signed document is emailed to the user AND sent back via webhook"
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
        "OTP-based authentication on every signing",
        "Webhook callbacks to notify client applications",
        "Automated expiry reminders via Cron Jobs",
        "Full audit trail for compliance",
        "Handles 1,000+ signings/month"
      ]
    }
  },
  {
    title: "REKYC Platform",
    description: "Update your KYC details digitally through a compliance-approved workflow.",
    cardDescription: "Secure KYC update platform with AES encryption for sensitive data and audit logging.",
    technologies: ["Flask", "PostgreSQL", "AES Encryption", "AWS S3", "AWS EC2", "Digilocker", "Nginx"],
    liveLink: "https://rekyc.meon.co.in/v1/company/meon_rekyc/modification/login",
    details: {
      whatItDoes: "A REKYC platform that lets investors modify and update their personal and financial details through a regulatory-compliant digital process — without visiting a branch.",
      howItWorks: [
        "User logs into the REKYC portal",
        "Existing user details are fetched from the client's Backoffice API",
        "User modifies required fields (name, address, bank details, nominee, etc.)",
        "For address updates — user verifies via Digilocker or Penny Drop",
        "Updated data is pushed to Client Backoffice, BSE, NSE, CDSL, NSDL",
        "Full audit log maintained for regulatory compliance"
      ],
      keyFeatures: [
        "Compliance-approved modification workflow",
        "Digilocker integration for address proof verification",
        "Penny Drop for real-time bank account validation",
        "AES encryption for all sensitive data",
        "Multi-depository push (BSE, NSE, CDSL, NSDL)",
        "Audit logging for every modification"
      ]
    }
  },
  {
    title: "IPO Management System",
    description: "Apply IPO bids on NSE and BSE with off-hours and pre-bidding support.",
    cardDescription: "IPO bid platform with off-hours scheduling via APScheduler and real-time monitoring.",
    technologies: ["Flask", "APScheduler", "PostgreSQL", "Gunicorn", "AWS EC2", "Nginx"],
    liveLink: "https://ipo.meon.co.in/marfatia",
    details: {
      whatItDoes: "An IPO bid management platform that allows investors to apply for IPO bids on both NSE and BSE exchanges — including off-hours bidding and pre-bidding support.",
      howItWorks: [
        "User logs in and selects an active IPO",
        "Places a bid (price + quantity) for NSE or BSE",
        "If market is open: Bid is immediately submitted to the exchange",
        "If market is closed: Bid is securely stored in the database",
        "APScheduler runs scheduled jobs — when market opens, all stored bids auto-submit",
        "Admin panel provides real-time bid monitoring"
      ],
      keyFeatures: [
        "Supports both NSE and BSE bid submission",
        "Off-hours bid storage with auto-submission",
        "Pre-bidding support",
        "Zero-downtime concurrent multi-user submissions",
        "Admin panel for real-time monitoring"
      ]
    }
  },
  {
    title: "Account Closure Platform",
    description: "Close your investment account digitally with eSign in a compliance-approved flow.",
    cardDescription: "Cloud-based account closure management system with multi-company support.",
    technologies: ["Flask", "PostgreSQL", "AWS S3", "AWS EC2", "eSign", "Nginx"],
    liveLink: "https://closure.meon.co.in/cloud_closure/closure/ACAgarwal",
    details: {
      whatItDoes: "A cloud-based account closure platform that enables investors to close their investment accounts through a fully digital, compliance-approved workflow — no physical paperwork required.",
      howItWorks: [
        "User logs into the closure portal",
        "Account details are fetched and displayed for review",
        "User initiates the closure request",
        "An account closure form is generated digitally",
        "User completes eSign on the closure form",
        "Signed document is stored securely on AWS S3",
        "Closure is processed in a compliance-approved manner"
      ],
      keyFeatures: [
        "Fully digital — no physical forms needed",
        "eSign integration for legally valid closure",
        "Multi-company / multi-tenant support",
        "Secure document storage on AWS S3",
        "Compliance-approved closure workflow"
      ]
    }
  },
  {
    title: "Nginx Load Balancer + NFS",
    description: "High-availability setup with Round Robin and Least Connections load balancing.",
    cardDescription: "Distributed traffic across Flask servers using Round Robin & Least Connections.",
    technologies: ["Nginx", "NFS", "Flask", "AWS EC2", "DevOps"],
    details: {
      whatItDoes: "A high-availability infrastructure setup that distributes traffic across multiple Flask servers and provides shared storage for consistent file delivery.",
      keyFeatures: [
        "Nginx reverse proxy with Round Robin + Least Connections algorithms",
        "NFS shared storage for static files across servers",
        "Eliminates file duplication and ensures consistency",
        "High availability and fault tolerance",
        "Supports horizontal scaling"
      ]
    }
  }
];