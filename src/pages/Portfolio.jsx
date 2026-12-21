import React from 'react';
import Project from '../components/Project';
import '../styles/Portfolio.css';

const categories = [
  {
    label: 'Cloud and Data Engineering',
    projects: [
      {
        title: 'Invoice Tracker Automation',
        repoLink: 'https://github.com/yahm0/InvoiceTrackerAutomation',
        description:
          'Google Apps Script that reads invoice emails, extracts the number, amount and currency from the text or PDF, and logs them to a Google Sheet. Handles duplicates, retries and untrusted input, with automated tests.',
      },
      {
        title: 'Infrastructure as Code',
        repoLink: 'https://github.com/yahm0/Infrastructure-as-Code-Example',
        description:
          'Terraform for a secure AWS environment (private VPC, RDS database, IAM roles, encrypted S3) across dev, staging and prod.',
      },
      {
        title: 'Atlas Ingest (in progress)',
        description:
          'Serverless AWS pipeline for SEC filings. The infrastructure code, file validation and text-extraction trigger are written. The AI processing steps are not built yet.',
      },
      {
        title: 'Lyra Insight (in progress)',
        description:
          'Question answering over SEC filings. The AWS infrastructure is defined in CDK. The search and answer code is not built yet.',
      },
    ],
  },
  {
    label: 'Mathematics and Modeling',
    projects: [
      {
        title: 'Selling a Decaying Asset: A Markov Stopping Rule',
        paperLink:
          'https://github.com/yahm0/Selling-a-Decaying-Asset-A-Markov-Stopping-Rule/blob/main/paper/markov-stopping.pdf',
        repoLink:
          'https://github.com/yahm0/Selling-a-Decaying-Asset-A-Markov-Stopping-Rule',
        description:
          'When to sell an asset whose quality changes at random. Proves the best rule is a threshold, tests it against simpler rules, and measures the cost of estimating the model from limited data. Julia.',
      },
      {
        title: 'Modeling DNA Evolution as a Markov Chain',
        paperLink:
          'https://github.com/yahm0/Modeling-DNA-Evolution-as-a-Markov-Chain/blob/main/paper/jukes-cantor.pdf',
        repoLink:
          'https://github.com/yahm0/Modeling-DNA-Evolution-as-a-Markov-Chain',
        description:
          'The Jukes-Cantor model of DNA change: exact convergence time, an estimate of the time separating two sequences, and a simulation of when that estimate fails. Julia.',
      },
      {
        title: 'Geometry of Bezier Curves in Typography',
        repoLink:
          'https://github.com/yahm0/The-Geometry-of-Bezier-Curves-in-Typography',
        description:
          'Explores how Bezier curves and linear transformations define digital type, bridging applied mathematics and computational design.',
      },
      {
        title: 'Linear Transformations Report',
        repoLink: 'https://github.com/yahm0/linear-transformations-report',
        description:
          '27-page LaTeX report exploring linear transformations with custom theorem environments and MATLAB visualizations.',
      },
    ],
  },
  {
    label: 'Web Development',
    projects: [
      {
        title: 'React Portfolio',
        deployedLink: 'https://adamnuccio.com',
        repoLink: 'https://github.com/yahm0/AMN-REACT.JS-Portfolio',
        description:
          'Performance-optimized personal portfolio built with React 18, React Router, and code splitting. Deployed on Netlify.',
      },
      {
        title: 'Terminal Software Website',
        deployedLink: 'https://terminalsoftware.gg',
        description:
          'Website for Terminal Software, an independent game studio, and its first game, ArmHustle.',
      },
      {
        title: 'Book Search Engine',
        repoLink: 'https://github.com/yahm0/Book-Search-Engine-And-Manager',
        description:
          'Full-stack app for searching and managing books with Google Books API integration and user authentication.',
      },
    ],
  },
];

function Portfolio() {
  return (
    <div className='portfolio-page'>
      <h2 className='portfolio-heading'>Projects</h2>
      {categories.map((cat) => (
        <section key={cat.label} className='portfolio-section'>
          <p className='portfolio-section-label'>{cat.label}</p>
          <div className='portfolio-grid'>
            {cat.projects.map((project) => (
              <Project key={project.title} {...project} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Portfolio;
