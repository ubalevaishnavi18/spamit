# SpamIt — AI/ML Email Spam Classifier

SpamIt is an email and message classification system designed to identify whether a given text is likely to be **spam** or **legitimate (not spam)**.

The project provides a web-based interface built with **Next.js and TypeScript**. Users can paste email content into the application and receive a classification result along with a confidence score and an explanation of the detected indicators.

## Features

* Classifies email/message content as **SPAM** or **NOT SPAM**
* Displays a classification confidence score
* Provides basic indicators behind the prediction
* Includes sample spam and legitimate messages for testing
* Responsive web interface for desktop and mobile devices
* Built with Next.js and TypeScript
* Suitable for deployment on Vercel
* No database is required for the current implementation

## Technology Stack

### Frontend

* Next.js 14
* React 18
* TypeScript
* CSS

### Classification

The current demonstration implementation uses a lightweight text-scoring approach that evaluates common spam-related indicators.

For a complete machine-learning implementation, the classification layer can be replaced with a trained NLP model such as:

* TF-IDF + Multinomial Naive Bayes
* TF-IDF + Logistic Regression
* TF-IDF + Linear SVM

## System Architecture

The intended architecture of the application is:

```text
User
 │
 │  Email / Message
 ▼
Next.js Web Interface
 │
 ▼
Text Preprocessing
 │
 ▼
Feature Extraction
 │
 ▼
Trained Classification Model
 │
 ▼
Prediction
 │
 ├── SPAM
 │
 └── NOT SPAM
```

For the current version, the classification logic runs directly in the client application. A trained ML model can later be integrated through a Next.js API route or an external inference service.

## Getting Started

### Prerequisites

Install the following software before running the project:

* Node.js 18 or later
* npm

Verify the installation:

```bash
node -v
npm -v
```

If PowerShell blocks `npm.ps1` on Windows, use:

```powershell
npm.cmd -v
```

and:

```powershell
npm.cmd install
npm.cmd run dev
```

Alternatively, PowerShell can be configured for the current user with:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Installation

Clone or extract the project and move into the project directory:

```bash
cd spamit
```

Install the dependencies:

```bash
npm install
```

### Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

## Production Build

To create a production build:

```bash
npm run build
```

To run the production server locally:

```bash
npm start
```

## Deployment on Vercel

SpamIt is structured as a standard Next.js application and can be deployed on Vercel.

### Using GitHub

1. Create a GitHub repository.
2. Upload the contents of the `spamit` project.
3. Sign in to Vercel.
4. Select **Add New Project**.
5. Import the GitHub repository.
6. Vercel should automatically detect **Next.js**.
7. Use the default build settings.
8. Select **Deploy**.

The project does not require environment variables for the current implementation.

## Machine Learning Extension

The current classifier is intended as a lightweight demonstration. For an academic or production-oriented AI/ML implementation, the next stage is to train an actual text-classification model.

A typical pipeline would be:

```text
Dataset
   │
   ▼
Text Cleaning
   │
   ▼
Tokenization
   │
   ▼
TF-IDF Vectorization
   │
   ▼
Train/Test Split
   │
   ▼
ML Classifier
   │
   ▼
Model Evaluation
   │
   ▼
Saved Model
   │
   ▼
Next.js API / Inference Service
   │
   ▼
Web Application
```

### Recommended Models

**Multinomial Naive Bayes**

A strong baseline for text classification and relatively lightweight to deploy.

**Logistic Regression**

Useful for binary text classification and provides interpretable probability estimates.

**Linear SVM**

Often performs well on high-dimensional TF-IDF text features.

## Dataset

Possible datasets for training the classifier include:

* **UCI SMS Spam Collection**
* **SpamAssassin Public Corpus**

The dataset should contain text samples with corresponding labels, for example:

```text
Message                                      Label
-----------------------------------------------------
"Congratulations! You won a prize..."       spam
"Please send me the project report."         ham
```

The dataset should be divided into training and testing sets so that the model can be evaluated on messages it has not previously seen.

## Model Evaluation

A proper ML implementation should not rely only on accuracy.

Recommended evaluation metrics include:

* Accuracy
* Precision
* Recall
* F1-score
* Confusion Matrix

For a spam classifier, precision and recall are particularly important because both false positives and false negatives affect the usefulness of the system.

## Project Structure

```text
spamit/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   └── SpamClassifier.tsx
│
├── next.config.mjs
├── package.json
├── tsconfig.json
├── next-env.d.ts
├── vercel.json
├── .gitignore
└── README.md
```

## Current Implementation

The current version is a frontend-focused working implementation intended to demonstrate the complete user flow:

```text
Email Input
     ↓
Text Analysis
     ↓
Spam Indicators
     ↓
Classification
     ↓
Confidence Score
```

It should **not** be presented as a trained machine-learning model.

For a genuine AI/ML project, the classification function should be replaced by an inference pipeline using a model trained on a labeled spam dataset.

## Future Improvements

Potential improvements include:

1. Train the classifier using a real spam dataset.
2. Add TF-IDF feature extraction.
3. Compare multiple ML algorithms.
4. Add model evaluation and confusion-matrix reporting.
5. Move inference to a server-side API.
6. Add email subject-line analysis.
7. Detect suspicious URLs and attachments.
8. Store anonymized classification statistics.
9. Add an API endpoint for external applications.
10. Improve robustness against previously unseen spam patterns.

## License

This project is intended for educational and academic use. Add an appropriate open-source license if the project is distributed publicly.
