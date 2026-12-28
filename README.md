# Student Management API – CI/CD with GitHub Actions & Vercel

A simple Student Management REST API built with **Node.js and Express.js**, with an automated CI/CD pipeline using **GitHub Actions** and **Vercel**.

This project demonstrates how to automate code quality checks, run tests, and control production deployments instead of deploying every code change without verification.

## 🚀 Live Demo

**API:** https://cicd-express-backend.vercel.app

## 📌 Project Overview

This project was created as a practical way to understand how Continuous Integration and Continuous Deployment (CI/CD) work in a real development workflow.

Whenever code is pushed to the `main` branch, GitHub Actions automatically:

1. Installs project dependencies.
2. Runs ESLint to check code quality.
3. Executes automated tests.
4. Tests the application using Node.js 22 and 24.
5. Deploys to Vercel only when all checks pass.
6. Verifies the deployed API endpoints.

This helps ensure that only code that passes the required checks is deployed to production.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| pnpm | Package management |
| Supertest | API testing |
| Node.js Test Runner | Automated tests |
| ESLint | Code quality checks |
| GitHub Actions | CI/CD automation |
| Vercel | Application hosting and deployment |

## ✨ Features

- REST API built with Express.js.
- Welcome endpoint.
- Health-check endpoint.
- Student records endpoint with demo data.
- Automated API testing.
- Automated code quality checks.
- Testing across multiple Node.js versions.
- Automated deployment to Vercel.
- Production endpoint verification.
- Deployment restricted to successful pushes to the `main` branch.

## 📂 Project Structure

```text
cicd-express-backend/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── src/
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── app.test.js
│
├── .gitignore
├── eslint.config.cjs
├── package.json
├── pnpm-lock.yaml
└── vercel.json
```

## ⚙️ Getting Started

You can run this project locally by following these steps.

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/installation)
- [Git](https://git-scm.com/)

### 2. Clone the repository

```bash
git clone https://github.com/kinus-bit/cicd-express-backend.git
```

Navigate into the project:

```bash
cd cicd-express-backend
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
NODE_ENV=development
```

### 5. Start the application

```bash
pnpm dev
```

The server should start on:

```text
http://localhost:3000
```

## 🔗 API Endpoints

The API currently provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns a welcome message |
| GET | `/health` | Checks API health |
| GET | `/students` | Returns demo student records |

You can test these endpoints using your browser, Postman or another API testing tool.

## 🧪 Running Tests

The project uses Node.js's built-in test runner and Supertest.

Run the automated tests:

```bash
pnpm test
```

The tests check that the API endpoints return the expected HTTP status codes and responses.

## 🔍 Code Quality

ESLint is used to identify potential code quality issues.

Run:

```bash
pnpm lint
```

## 🔄 Understanding the CI/CD Pipeline

The pipeline is configured in:

```text
.github/workflows/ci.yml
```

It contains three main jobs:

### 1. Code Quality (Lint)

ESLint checks the code for potential errors and coding issues.

### 2. Automated Testing

The application tests run on two Node.js versions:

- Node.js 22
- Node.js 24

The testing job depends on the lint job, meaning it only runs after linting succeeds.

### 3. Production Deployment

Vercel deployment is triggered only when:

- Code is pushed to the `main` branch.
- Code quality checks pass.
- Automated tests pass.

After deployment, Vercel verifies the `/health` and `/students` endpoints.

Pull requests trigger code quality checks and tests but do not trigger production deployment.

## 🔐 GitHub Secrets

The deployment workflow requires the following GitHub repository secrets:

| Secret | Purpose |
|---|---|
| `VERCEL_TOKEN` | Authenticates Vercel CLI |
| `VERCEL_ORG_ID` | Identifies the Vercel account or team |
| `VERCEL_PROJECT_ID` | Identifies the Vercel project |

These credentials should be configured under:

**GitHub Repository → Settings → Secrets and variables → Actions**

Never commit private credentials or tokens to your repository.

## 📚 What I Learned

Through this project, I gained practical experience with:

- Understanding Continuous Integration and Continuous Deployment.
- Writing and running automated API tests.
- Integrating GitHub Actions into a backend project.
- Configuring multiple jobs and job dependencies.
- Running tests across different Node.js versions.
- Managing environment variables and deployment secrets.
- Connecting GitHub Actions to Vercel.
- Controlling production deployments through automated checks.
- Verifying deployments and understanding rollback strategies.

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Run the tests and lint checks.
5. Submit a pull request.

## 👨‍💻 Author

**Allan Kinuthia Mungai**

- GitHub: [@kinus-bit](https://github.com/kinus-bit)
- LinkedIn: [Allan Mungai](https://linkedin.com/in/allankinuthiamungai/)

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Built as a hands-on learning project to understand CI/CD in backend development.**