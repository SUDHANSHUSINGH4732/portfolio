export const experience = [
  {
    title: "Python Developer",
    company: "Meon Technologies",
    date: "July 2024 – Present",
    responsibilities: [
      "Built OCR-based KYC microservice extracting Aadhaar, PAN, and bank details with 95%+ field accuracy, reducing manual verification time by ~70%.",
      "Fine-tuned T5 seq2seq model on custom Aadhaar and PAN JSONL datasets using HuggingFace for structured JSON field extraction.",
      "Developed eSign platform handling 1,000+ document signings/month with OTP authentication, audit trail, and secure PDF storage on AWS S3.",
      "Built IPO bid management system with APScheduler for off-hours automation and concurrent multi-user submissions with zero downtime.",
      "Developed REKYC platform with AES encryption for sensitive data and audit logging for regulatory compliance.",
      "Configured Nginx as Load Balancer (Round Robin + Least Connections) across 2 app servers, reducing per-server load by ~50%.",
      "Set up NFS shared storage across load-balanced Flask servers for consistent static file delivery.",
      "Built CI/CD pipeline via Bitbucket Pipelines, cutting deployment time by ~40%.",
      "Identified and resolved 10+ VAPT vulnerabilities (XSS, clickjacking, insecure headers) and enforced HTTPS.",
      "Deployed all services using Docker + Gunicorn + Nginx with environment-specific configs in production."
    ]
  }
];