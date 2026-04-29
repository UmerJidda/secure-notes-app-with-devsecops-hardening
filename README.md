# Secure Notes API with DevSecOps Hardening

A production-style Node.js API demonstrating secure backend development combined with DevSecOps practices. This project integrates authentication, input validation, containerization, and vulnerability scanning with risk-based enforcement in a CI/CD pipeline.

---

## Overview

This project simulates a real-world backend service and focuses on integrating security controls early in the development lifecycle (shift-left security). It also demonstrates how to make practical security decisions based on vulnerability analysis rather than aiming for unrealistic “zero vulnerability” states.

---

## Key Features

* JWT-based authentication and authorization
* Input validation using express-validator
* Rate limiting to mitigate brute-force attacks
* Environment-based secret management
* Dockerized application for consistent deployment
* Container vulnerability scanning using Trivy
* CI/CD pipeline with security enforcement
* Risk-based vulnerability handling strategy

---

## Architecture

Developer push → GitHub repository → GitHub Actions pipeline
→ Dependency installation → Docker image build
→ Trivy vulnerability scan → Policy enforcement

The pipeline is designed to block deployments only when critical vulnerabilities are detected.

---

## Technology Stack

* Node.js (Express)
* Docker
* GitHub Actions
* Trivy
* express-validator
* jsonwebtoken
* bcryptjs

---

## Security Controls

| Control            | Description                            |
| ------------------ | -------------------------------------- |
| Input validation   | Prevents malformed or malicious input  |
| JWT authentication | Secures API endpoints                  |
| Rate limiting      | Protects against brute-force attacks   |
| Secret management  | Prevents hardcoded credentials         |
| Container scanning | Identifies vulnerabilities in images   |
| CI/CD enforcement  | Blocks insecure builds based on policy |

---

## Vulnerability Analysis

Container image scanning identified the following:

* HIGH: 11 vulnerabilities
* MEDIUM: 1
* LOW: 2

These vulnerabilities originate from transitive dependencies (e.g., tar, minimatch) and system-level packages.

### Security Decision

* No direct exploit path identified within the application context
* Full remediation not feasible due to indirect dependency chain
* Implemented policy:

  * Fail pipeline on CRITICAL vulnerabilities
  * Allow HIGH vulnerabilities with monitoring and documentation

This reflects real-world DevSecOps practices where risk is managed, not ignored or oversimplified.

---

## CI/CD Pipeline

Pipeline stages:

1. Checkout source code
2. Install dependencies
3. Build Docker image
4. Run Trivy vulnerability scan
5. Enforce policy (fail on CRITICAL)

---

## Running Locally

Install dependencies and start the application:

```bash
npm install
npm run dev
```

---

## Running with Docker

Build and run the container:

```bash
docker build -t secure-notes-app .
docker run -p 5000:5000 secure-notes-app
```

---

## API Endpoints

### Authentication

POST /auth/register
POST /auth/login

### Notes (Protected)

GET /notes
POST /notes

---

## Key Learnings

* Applied shift-left security in development workflow
* Understood and analyzed transitive dependency risks
* Implemented risk-based vulnerability management
* Integrated security checks into CI/CD pipeline
* Built a containerized application with enforceable security controls

---

## Future Improvements

* Integrate SAST (e.g., SonarQube)
* Add secret scanning in pipeline
* Implement role-based access control (RBAC)
* Deploy to a cloud environment (AWS/GCP)
* Add centralized logging and monitoring

---

## Author

This project was built as a hands-on exercise to demonstrate secure backend development combined with practical DevSecOps implementation.
