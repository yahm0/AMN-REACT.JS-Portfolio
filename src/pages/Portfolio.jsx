import React from 'react';
import Project from '../components/Project';
import '../styles/Portfolio.css';

const categories = [
  {
    label: 'Mathematics and Modeling',
    projects: [
      {
        title: 'Quant Options Decision Engine',
        repoLink: 'https://github.com/yahm0/quant-options-decision-engine',
        description:
          'Tests whether an options trade still has positive expected value after real costs, using Black-Scholes-Merton pricing and Monte Carlo simulation. Any failed check means no trade. Not yet backtested on market history. Python.',
      },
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
        title: 'Breaking a Many-Time Pad',
        paperLink:
          'https://github.com/yahm0/many-time-pad/blob/main/paper/many-time-pad.pdf',
        repoLink: 'https://github.com/yahm0/many-time-pad',
        description:
          'A one-time pad is unbreakable only if its key is never reused. Recovers a 26-byte key that was used eleven times, and proves what a reused key gives away. Maple.',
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
          'Illustrated LaTeX report exploring linear transformations with custom theorem environments and MATLAB visualizations.',
      },
    ],
  },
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
        title: 'Serverless SEC Filings Pipeline (in progress)',
        repoLink: 'https://github.com/yahm0/Serverless-SEC-Filings-Pipeline',
        description:
          'AWS pipeline that collects and processes SEC filings, defined in Python with AWS CDK. The infrastructure code, file validation and text-extraction trigger are written. The AI processing steps are not built yet.',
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
        title: 'ArmHustle (coming soon)',
        deployedLink: 'https://armhustle.gg',
        repoLink: 'https://github.com/yahm0/armhustle-site',
        description:
          'One-page site for ArmHustle, an arcade arm wrestling roguelike coming to Android, iOS and Steam.',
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
