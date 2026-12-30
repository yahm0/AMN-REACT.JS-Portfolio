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
          'Estimates whether an options spread has positive expected value under its own model, after trading costs, using Black-Scholes-Merton pricing and Monte Carlo simulation.',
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
          'A many-time pad is a one-time pad whose key gets reused, which makes it breakable. Recovers a 26-byte key that was used eleven times, and proves what the reuse gives away. Maple.',
      },
      {
        title: 'Geometry of Bezier Curves in Typography',
        repoLink:
          'https://github.com/yahm0/The-Geometry-of-Bezier-Curves-in-Typography',
        description:
          'Explores how Bezier curves and linear transformations define digital type, bridging applied mathematics and computational design.',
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
        title: 'Serverless SEC Filings Pipeline',
        repoLink: 'https://github.com/yahm0/Serverless-SEC-Filings-Pipeline',
        description:
          'AWS pipeline designed to collect and process SEC filings, defined in Python with AWS CDK. The infrastructure code, file validation and text-extraction trigger are written. The filing download and AI processing steps are not built yet.',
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
        title: 'Terminal Software Web App',
        deployedLink: 'https://terminalsoftware.gg',
        description:
          'Web app for a game studio, built on React and Firebase to link player accounts with its game, ArmHustle.',
      },
      {
        title: 'ArmHustle Website',
        deployedLink: 'https://armhustle.gg',
        description:
          'One-page site for ArmHustle, an arcade arm wrestling roguelike coming to Android and iOS.',
      },
    ],
  },
  {
    label: 'Game Development',
    projects: [
      {
        title: 'ArmHustle',
        description:
          'Arcade arm wrestling roguelike that applies mathematical models to graphics and gameplay: lattice math in the pixel art, and Markov chain and Monte Carlo models that tune the difficulty. Built in Unity and C#.',
        // Put a store page URL in place of null to turn that emblem into a link.
        stores: { Android: null, iOS: null },
      },
      {
        title: 'Axon Terminal',
        description:
          "Immersive sim that blends GoldenEye's gunplay with the stealth of Thief. Fight or sneak through levels designed with lattice math. Built in Unity 6 and C#.",
        stores: { Steam: null, 'itch.io': null },
      },
      {
        title: 'Nine Strange Graves',
        description:
          'Tactical RPG with trail survival, set in a retro-futuristic fantasy world. Built in C with GBDK to run on a Game Boy Color cartridge.',
        stores: { Steam: null, 'itch.io': null },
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
