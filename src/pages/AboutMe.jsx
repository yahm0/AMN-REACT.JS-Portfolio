import React from 'react';
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../constants/contact';
import '../styles/AboutMe.css';

function AboutMe() {
  return (
    <div className='about-me-background'>
      <div className='about-me-container'>
        {/* Bio Section */}
        <div className='bio-container'>
          <section className='about-me-header'>
            <img
              src='/assets/imgs/AMNHS.jpg'
              alt='Adam Nuccio'
              className='profile-picture w-32 h-32 md:w-48 md:h-48 object-cover rounded-full'
            />
          </section>
          <section className='about-me-card'>
            <h1 className='about-me-name'>Adam Nuccio</h1>
            <p className='tagline'>
              Data Engineering | Statistical Modeling | Applied Mathematics
            </p>
            <p className='contact-email'>
              <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
            </p>

            <p>
              I blend mathematical rigor with IT leadership to build scalable,
              data-driven systems. I&apos;m completing a B.S. in Mathematics
              (Computational &amp; Applied) at the University of South Florida,
              with a concentration in Discrete Math and Cryptography, finishing
              in May 2027.
            </p>

            <h3>Experience</h3>

            <h4>Terminal Software</h4>
            <p>
              I founded Terminal Software, an independent game studio, and built
              its technology and operations. I calibrated ArmHustle&apos;s four
              difficulty tiers to within about one point of their target win
              rates, using a Monte Carlo match simulator in C# run over 2,000
              seeded matches per tier. I also designed the player stats backend
              on Firebase and coordinate a rotating group of 1099 contractors
              across design, art and operations.
            </p>

            <h4>Infrastructure &amp; Operations</h4>
            <p>
              As Director of IT at Stan Weaver &amp; Company, I built the IT
              department from the ground up and managed a $1M+ annual budget. I
              led the Cors-Air merger integration, consolidating 200+ user
              accounts for 40+ employees into one hybrid domain in an overnight
              cutover. I built two data centers with Azure hybrid cloud and the
              company&apos;s first CRM, help desk and knowledge base, raising
              uptime from 95% to 99.999%, and cut report query times by 60%
              through ERP-to-Power BI pipelines. I also implemented an ELK
              observability stack, Intune device management, and Azure AD RBAC,
              and migrated legacy PBX to RingCentral VoIP. I led up to 6 direct
              reports at a time, and 10 over the role.
            </p>

            <h4>Cloud Engineering &amp; Consulting</h4>
            <p>
              As founder of Green Pipe Analytics, I reduced client
              infrastructure costs by 30% and deployment times by 40% through
              cloud-native frameworks and microservices. As an AWS ProServe
              Cloud Consultant intern, I built a retrieval system over NIOSH
              safety guidance on Textract, Comprehend, and Bedrock that answers
              compliance questions 80% faster, and designed a DynamoDB and
              Athena data lake for 99.99% availability that cut query times by
              30%. I validated cost and resilience before launch with Monte
              Carlo simulations of request volume, run time, latency and error
              rates, and automated GDPR workflows with CloudFormation.
            </p>

            <h3>Technical Foundation</h3>
            <p>
              Eight years in U.S. Navy aviation maintenance (active duty and
              Reserves), followed by enterprise network engineering, sharpened
              my ability to diagnose complex systems under pressure. That
              operational discipline now drives how I apply discrete mathematics
              and cryptography to build secure, resilient data pipelines.
            </p>
          </section>
        </div>

        {/* Disciplines Section */}
        <div className='disciplines-container'>
          <h3>Disciplines</h3>
          <div className='grid-layout'>
            <div className='discipline'>
              <h4>Data Engineering</h4>
              <p>
                Building ETL pipelines and data platforms on AWS, Azure and
                Google Cloud, and tuning query performance so data arrives clean
                and on time.
              </p>
            </div>
            <div className='discipline'>
              <h4>Statistical Modeling</h4>
              <p>
                Building probabilistic models for risk and validation, from
                Monte Carlo checks of cost, latency and error rates before
                launch to Markov chain models of long-run behavior.
              </p>
            </div>
            <div className='discipline'>
              <h4>Applied Mathematics</h4>
              <p>
                Applying discrete math, cryptography, and stochastic processes
                to solve complex engineering and security problems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
