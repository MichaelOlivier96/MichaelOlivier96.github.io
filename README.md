# Michael S. Olivier — Cloud Engineering Portfolio

Live site: **[https://michaelolivier96.github.io/](https://michaelolivier96.github.io/)**

A static cloud engineering portfolio showcasing infrastructure-as-code projects, architecture decision records (ADRs), and live deployment verification.

## Featured Projects

- **[Azure Terraform CI/CD & DevSecOps Pipeline](https://github.com/MichaelOlivier96/azure-terraform-cicd)** — Keyless GitHub Actions governance layer for Azure Terraform deployments using immutable OIDC subject claims, dual least-privilege Managed Identities, Entra-only remote state, ephemeral Key Vault write-only secrets, automated `tflint`/`trivy`/`checkov` PR gates, and scheduled drift detection.
- **[Two-Tier Azure VNet with Terraform](https://github.com/MichaelOlivier96/azure-two-tier-vnet)** — Modular Azure infrastructure isolating a public Nginx web tier from a private VNet-delegated PostgreSQL 16 Flexible Server, with zero public SSH exposure, explicit egress controls, and verified end-to-end deployment proof.

## Architecture & Stack

- **Static frontend:** Zero-dependency semantic HTML, CSS, and vanilla JavaScript.
- **Deployment:** Automated CI/CD to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).
- **Link previews:** Custom `1200×630` OpenGraph card (`assets/og-preview.png`) for LinkedIn and social sharing.

## Connect

- [LinkedIn](https://www.linkedin.com/in/michael-s-olivier-b54710417)
