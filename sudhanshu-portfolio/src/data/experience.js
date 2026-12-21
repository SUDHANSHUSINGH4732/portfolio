export const experience = [
  {
    title: "Python Developer",
    company: "Meon Technologies",
    date: "July 2024 – Present",
    summary: "Building and operating fintech platforms across document intelligence, digital signing, investor onboarding, and IPO management.",
    responsibilities: [
      "Built an OCR-based KYC microservice with 95%+ field accuracy, reducing manual verification time by approximately 70%.",
      "Fine-tuned a T5 model with HuggingFace Transformers on custom Aadhaar and PAN datasets to extract structured JSON from OCR text.",
      "Developed an eSign platform processing 1,000+ document signings per month, with OTP authentication, audit trails, and secure storage on AWS S3.",
      "Built an IPO bid platform with APScheduler for off-hours automation and concurrent multi-user submissions.",
      "Developed secure ReKYC workflows with field-level validation, AES encryption, and audit logging.",
      "Configured Nginx load balancing across two application servers using Round Robin and Least Connections, reducing per-server load by approximately 50%.",
      "Implemented NFS shared storage across Flask servers for consistent static file delivery.",
      "Automated staging and production releases with Bitbucket Pipelines, reducing deployment time by approximately 40%.",
      "Resolved 10+ VAPT vulnerabilities, including XSS, clickjacking, and insecure headers, and enforced HTTPS across services.",
      "Deployed production services with Docker, Gunicorn, and Nginx using environment-specific configurations."
    ]
  }
];
