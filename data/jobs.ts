import { Job } from '@/lib/types';
import { companies } from './companies';

const companyMap = new Map(companies.map(c => [c.id, c]));

export const jobs: Job[] = [
  {
    id: '1',
    slug: 'senior-frontend-engineer-techflow',
    title: 'Senior Frontend Engineer',
    company: companyMap.get('1')!,
    location: 'San Francisco, CA',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 150000, max: 200000, currency: 'USD' },
    experience: 'senior',
    description: `We're looking for a Senior Frontend Engineer to join our product team at TechFlow. You'll be working on our cloud dashboard used by thousands of developers daily.

This is a hybrid role based in San Francisco. You'll collaborate closely with our design and backend teams to build performant, accessible, and beautiful user interfaces.

## What You'll Do
- Lead the development of key features for our web dashboard
- Mentor junior engineers and conduct code reviews
- Participate in architectural decisions and technical planning
- Collaborate with designers to implement pixel-perfect UIs
- Optimize application performance and user experience

## The Tech Stack
- React, TypeScript, Next.js
- GraphQL, REST APIs
- AWS, Kubernetes
- Figma for design collaboration`,
    requirements: [
      '5+ years of frontend development experience',
      'Expert knowledge of React and TypeScript',
      'Experience with Next.js and server-side rendering',
      'Strong understanding of web performance optimization',
      'Experience with testing (Jest, React Testing Library)',
      'Excellent communication skills'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Remote-first culture with hybrid option',
      'Unlimited PTO policy',
      'Health, dental, and vision insurance',
      '401(k) with 4% match',
      '$3,000 annual learning budget',
      'Home office stipend'
    ],
    postedAt: '2024-01-15T10:00:00Z',
    views: 1247,
    applications: 45
  },
  {
    id: '2',
    slug: 'backend-engineer-dataforge',
    title: 'Backend Engineer',
    company: companyMap.get('2')!,
    location: 'New York, NY',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 140000, max: 180000, currency: 'USD' },
    experience: 'mid',
    description: `Join DataForge as a Backend Engineer the infrastructure that processes and help us build petabytes of data for our clients.

This is a fully remote position. You'll be part of a distributed team working on high-scale data pipelines and analytics engines.

## What You'll Do
- Design and implement scalable data processing systems
- Optimize query performance and data pipelines
- Build APIs for our analytics platform
- Work with cloud infrastructure (AWS/GCP)
- Mentor junior team members`,
    requirements: [
      '3+ years of backend development experience',
      'Strong proficiency in Python or Go',
      'Experience with distributed systems',
      'Knowledge of SQL and NoSQL databases',
      'Familiarity with cloud platforms (AWS/GCP)',
      'Experience with data pipelines and ETL'
    ],
    benefits: [
      'Competitive salary',
      'Equity in a growing startup',
      'Full health coverage',
      'Flexible work hours',
      '$2,500 learning budget',
      'Team offsite quarterly'
    ],
    postedAt: '2024-01-14T14:30:00Z',
    views: 892,
    applications: 32
  },
  {
    id: '3',
    slug: 'product-designer-greenwave',
    title: 'Product Designer',
    company: companyMap.get('3')!,
    location: 'Austin, TX',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 120000, max: 160000, currency: 'USD' },
    experience: 'mid',
    description: `We're seeking a talented Product Designer to shape the future of sustainable energy. At GreenWave, you'll design interfaces that make renewable energy accessible to everyone.

This role is fully remote. You'll work closely with product managers and engineers to create intuitive, beautiful experiences.

## What You'll Do
- Design user interfaces for our web and mobile products
- Create wireframes, prototypes, and high-fidelity mockups
- Conduct user research and usability testing
- Establish and maintain design systems
- Collaborate with engineering on implementation`,
    requirements: [
      '3+ years of product design experience',
      'Strong portfolio demonstrating UI/UX skills',
      'Proficiency in Figma',
      'Experience with design systems',
      'Understanding of accessibility standards',
      'Excellent visual design skills'
    ],
    benefits: [
      'Mission-driven work environment',
      'Competitive compensation',
      'Full benefits package',
      'Flexible schedule',
      'Professional development budget',
      'Sustainable office perks'
    ],
    postedAt: '2024-01-13T09:00:00Z',
    views: 654,
    applications: 28
  },
  {
    id: '4',
    slug: 'ml-researcher-neuralink',
    title: 'ML Research Scientist',
    company: companyMap.get('4')!,
    location: 'Boston, MA',
    type: 'full-time',
    remote: 'onsite',
    salary: { min: 180000, max: 250000, currency: 'USD' },
    experience: 'lead',
    description: `Join our research team at Neuralink Solutions and push the boundaries of artificial intelligence. You'll work on cutting-edge ML projects with real-world applications.

This is an onsite role in Boston. You'll have access to state-of-the-art computing resources and collaborate with world-class researchers.

## What You'll Do
- Conduct research in machine learning and AI
- Publish papers at top conferences (NeurIPS, ICML, ICLR)
- Develop novel algorithms and architectures
- Collaborate with engineering to productionize research
- Mentor junior researchers`,
    requirements: [
      'PhD in Computer Science, ML, or related field',
      'Strong publication record at top venues',
      'Expertise in deep learning and neural networks',
      'Strong Python and ML framework skills (PyTorch/TensorFlow)',
      'Excellent problem-solving abilities',
      'Strong communication skills'
    ],
    benefits: [
      'Industry-leading compensation',
      'Significant equity package',
      'Research budget ($50k/year)',
      'Conference travel budget',
      'Publication support',
      'Flexible schedule'
    ],
    postedAt: '2024-01-12T11:00:00Z',
    views: 2103,
    applications: 15
  },
  {
    id: '5',
    slug: 'devops-engineer-finstack',
    title: 'DevOps Engineer',
    company: companyMap.get('5')!,
    location: 'Chicago, IL',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 130000, max: 170000, currency: 'USD' },
    experience: 'mid',
    description: `FinStack is looking for a DevOps Engineer to help us scale our financial infrastructure. You'll be responsible for our cloud infrastructure that processes billions of dollars in transactions.

This is a hybrid role in Chicago with flexibility to work remotely.

## What You'll Do
- Design and maintain cloud infrastructure on AWS
- Implement CI/CD pipelines and deployment strategies
- Monitor system health and respond to incidents
- Optimize performance and cost efficiency
- Ensure security compliance`,
    requirements: [
      '3+ years of DevOps/SRE experience',
      'Strong experience with AWS',
      'Proficiency in Terraform, CloudFormation',
      'Experience with Kubernetes and Docker',
      'Knowledge of monitoring tools (Datadog, Prometheus)',
      'Experience with security best practices'
    ],
    benefits: [
      'Top-tier compensation',
      'Annual performance bonus',
      'Full health benefits',
      'RSUs',
      'Professional development',
      'Work from anywhere program'
    ],
    postedAt: '2024-01-11T16:00:00Z',
    views: 445,
    applications: 22
  },
  {
    id: '6',
    slug: 'fullstack-developer-healthbridge',
    title: 'Full Stack Developer',
    company: companyMap.get('6')!,
    location: 'Seattle, WA',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 125000, max: 165000, currency: 'USD' },
    experience: 'mid',
    description: `Help us revolutionize healthcare at HealthBridge. You'll build features for our telemedicine platform that connects patients with doctors worldwide.

This is a hybrid role in Seattle with 2 days in office per week.

## What You'll Do
- Develop features for our patient and provider portals
- Build and maintain REST and GraphQL APIs
- Work with healthcare data and compliance requirements
- Collaborate with product and design teams
- Participate in on-call rotation`,
    requirements: [
      '3+ years of full stack development experience',
      'Proficiency in React and Node.js',
      'Experience with TypeScript',
      'Knowledge of SQL databases',
      'Understanding of API design',
      'Experience with agile methodologies'
    ],
    benefits: [
      'Full healthcare coverage',
      'Mental health support',
      'Wellness programs',
      'Childcare assistance',
      '401(k) with company match',
      'Paid volunteer days'
    ],
    postedAt: '2024-01-10T08:00:00Z',
    views: 567,
    applications: 38
  },
  {
    id: '7',
    slug: 'quantum-software-engineer',
    title: 'Quantum Software Engineer',
    company: companyMap.get('7')!,
    location: 'Denver, CO',
    type: 'full-time',
    remote: 'onsite',
    salary: { min: 160000, max: 220000, currency: 'USD' },
    experience: 'senior',
    description: `Join Quantum Dynamics and work on problems that will define the future of computing. You'll develop software for quantum computers and simulators.

This is an onsite role in Denver with occasional remote work options.

## What You'll Do
- Develop quantum computing software and algorithms
- Work with quantum hardware and simulators
- Implement quantum error correction
- Collaborate with theoretical physicists
- Write documentation and tutorials
- Present research at conferences`,
    requirements: [
      '4+ years of software engineering experience',
      'Experience with quantum computing (Qiskit, Cirq)',
      'Strong Python skills',
      'Understanding of quantum mechanics',
      'PhD or equivalent experience preferred',
      'Strong mathematical background'
    ],
    benefits: [
      'Cutting-edge technology access',
      'PhD sponsorship program',
      'Publication opportunities',
      'University collaborations',
      'Premium equipment',
      'Relocation support'
    ],
    postedAt: '2024-01-09T13:00:00Z',
    views: 1567,
    applications: 12
  },
  {
    id: '8',
    slug: 'ios-developer-commercemax',
    title: 'iOS Developer',
    company: companyMap.get('8')!,
    location: 'Los Angeles, CA',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 130000, max: 175000, currency: 'USD' },
    experience: 'mid',
    description: `CommerceMax is looking for an iOS developer to build the next generation of our mobile shopping experience. Join millions of users who shop through our app daily.

This is a fully remote position with flexible hours.

## What You'll Do
- Build and maintain our iOS shopping app
- Implement new features and improvements
- Optimize app performance
- Work with SwiftUI and UIKit
- Collaborate with backend team
- Participate in code reviews`,
    requirements: [
      '3+ years of iOS development',
      'Expert in Swift and Xcode',
      'Experience with SwiftUI',
      'Understanding of iOS guidelines',
      'Knowledge of REST APIs',
      'App Store publishing experience preferred'
    ],
    benefits: [
      'Performance bonus',
      'Product discounts',
      'Free merch',
      'Team trips annually',
      'Hackathons every quarter',
      'Career growth opportunities'
    ],
    postedAt: '2024-01-08T10:00:00Z',
    views: 389,
    applications: 25
  },
  {
    id: '9',
    slug: 'security-analyst-cyberguard',
    title: 'Security Analyst',
    company: companyMap.get('9')!,
    location: 'Washington, DC',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 110000, max: 150000, currency: 'USD' },
    experience: 'mid',
    description: `Protect critical infrastructure at CyberGuard. You'll monitor threats, respond to incidents, and ensure our clients' systems remain secure.

This is a fully remote position with on-call responsibilities.

## What You'll Do
- Monitor security systems and alerts
- Respond to security incidents
- Conduct vulnerability assessments
- Develop security policies
- Train employees on security best practices
- Report to clients and stakeholders`,
    requirements: [
      '3+ years in cybersecurity',
      'Security certifications (CISSP, CEH, Security+)',
      'Experience with SIEM tools',
      'Knowledge of networking and protocols',
      'Incident response experience',
      'Clearance eligible preferred'
    ],
    benefits: [
      'Clearance path',
      'Training certifications paid',
      'Incident response bonus',
      'On-call compensation',
      'Fully remote',
      'Equipment budget'
    ],
    postedAt: '2024-01-07T15:00:00Z',
    views: 723,
    applications: 19
  },
  {
    id: '10',
    slug: 'frontend-developer-edusphere',
    title: 'Frontend Developer',
    company: companyMap.get('10')!,
    location: 'Portland, OR',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 100000, max: 140000, currency: 'USD' },
    experience: 'entry',
    description: `Start your career at EduSphere! We're looking for a frontend developer passionate about education technology to help build learning experiences for students worldwide.

This is a fully remote entry-level position.

## What You'll Do
- Build user interfaces for our learning platform
- Implement designs from Figma
- Write clean, maintainable code
- Test your code thoroughly
- Learn from senior team members
- Participate in code reviews`,
    requirements: [
      '1+ years of frontend experience',
      'Knowledge of React',
      'Familiarity with TypeScript',
      'Understanding of CSS',
      'Good communication skills',
      'Passion for education'
    ],
    benefits: [
      'Impact-driven mission',
      'Flexible PTO',
      'Education reimbursement',
      'Summer Fridays',
      'Remote-first',
      'Learning stipend'
    ],
    postedAt: '2024-01-06T09:00:00Z',
    views: 234,
    applications: 42
  },
  {
    id: '11',
    slug: 'autonomous-vehicle-engineer',
    title: 'Autonomous Vehicle Engineer',
    company: companyMap.get('11')!,
    location: 'Detroit, MI',
    type: 'full-time',
    remote: 'onsite',
    salary: { min: 140000, max: 190000, currency: 'USD' },
    experience: 'senior',
    description: `Work on the future of transportation at Autonomous Mobility. You'll develop software for self-driving vehicles that will make roads safer.

This is an onsite role in Detroit.

## What You'll Do
- Develop perception and planning systems
- Work with sensor data (cameras, lidar, radar)
- Implement machine learning models
- Test in simulation and real vehicles
- Collaborate with hardware team
- Document and present findings`,
    requirements: [
      '5+ years in autonomous systems',
      'Experience with ROS',
      'Strong C++ skills',
      'ML/deep learning experience',
      'Understanding of vehicle dynamics',
      'Experience with simulation tools'
    ],
    benefits: [
      'Free EV charging',
      'Vehicle discount',
      'Simulation budget',
      'Safety training',
      'Stock options',
      'Relocation bonus'
    ],
    postedAt: '2024-01-05T11:00:00Z',
    views: 1876,
    applications: 18
  },
  {
    id: '12',
    slug: 'satellite-software-engineer',
    title: 'Satellite Software Engineer',
    company: companyMap.get('12')!,
    location: 'Houston, TX',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 130000, max: 175000, currency: 'USD' },
    experience: 'mid',
    description: `Join SpaceFrontier and work on software that controls satellites in orbit. Your code will literally be in space!

This is a hybrid role in Houston.

## What You'll Do
- Develop satellite control software
- Work with embedded systems
- Test in simulation environments
- Collaborate with hardware team
- Monitor satellite health
- Debug issues in real-time`,
    requirements: [
      '3+ years of embedded software experience',
      'Experience with RTOS',
      'Strong C/C++ skills',
      'Understanding of communication protocols',
      'Space industry experience preferred',
      'Problem-solving skills'
    ],
    benefits: [
      'Mission-driven work',
      'Launch visit opportunities',
      'Industry connections',
      'Patent bonus program',
      'Zero-g training',
      'Premium snacks'
    ],
    postedAt: '2024-01-04T14:00:00Z',
    views: 1432,
    applications: 8
  },
  {
    id: '13',
    slug: 'data-scientist-dataforge',
    title: 'Data Scientist',
    company: companyMap.get('2')!,
    location: 'New York, NY',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 135000, max: 180000, currency: 'USD' },
    experience: 'mid',
    description: `Help us unlock insights from data at DataForge. You'll build models that help our clients make better decisions.

This is a fully remote position.

## What You'll Do
- Build predictive models
- Analyze large datasets
- Create data visualizations
- Work with stakeholders
- Deploy models to production
- Present findings to clients`,
    requirements: [
      '3+ years of data science experience',
      'Strong Python skills',
      'Experience with ML frameworks',
      'SQL expertise',
      'Statistics background',
      'Communication skills'
    ],
    benefits: [
      'Competitive salary',
      'Equity',
      'Health benefits',
      'Learning budget',
      'Flexible hours',
      'Team events'
    ],
    postedAt: '2024-01-03T10:00:00Z',
    views: 567,
    applications: 31
  },
  {
    id: '14',
    slug: 'technical-product-manager',
    title: 'Technical Product Manager',
    company: companyMap.get('1')!,
    location: 'San Francisco, CA',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 160000, max: 210000, currency: 'USD' },
    experience: 'senior',
    description: `Lead product strategy at TechFlow. You'll work with engineering and design to build products that developers love.

This is a hybrid role in San Francisco.

## What You'll Do
- Define product roadmap
- Work with engineering teams
- Conduct user research
- Analyze metrics
- Communicate with stakeholders
- Drive product vision`,
    requirements: [
      '5+ years of product management',
      'Technical background',
      'Experience with developer tools',
      'Strong analytical skills',
      'Excellent communication',
      'Experience with agile'
    ],
    benefits: [
      'Competitive compensation',
      'Equity',
      'Remote-first option',
      'Unlimited PTO',
      'Health benefits',
      'Learning budget'
    ],
    postedAt: '2024-01-02T09:00:00Z',
    views: 834,
    applications: 27
  },
  {
    id: '15',
    slug: 'qa-engineer-healthbridge',
    title: 'QA Engineer',
    company: companyMap.get('6')!,
    location: 'Seattle, WA',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 90000, max: 120000, currency: 'USD' },
    experience: 'mid',
    description: `Ensure quality at HealthBridge. You'll test our healthcare platform to ensure it meets the highest standards.

This is a hybrid role in Seattle.

## What You'll Do
- Write test plans and cases
- Execute manual and automated tests
- Report bugs
- Work with developers
- Improve testing processes
- Ensure HIPAA compliance`,
    requirements: [
      '2+ years of QA experience',
      'Experience with automation',
      'Knowledge of testing frameworks',
      'Attention to detail',
      'Healthcare experience preferred',
      'Communication skills'
    ],
    benefits: [
      'Full healthcare',
      'Mental health support',
      'Wellness programs',
      'Childcare assistance',
      '401(k) match',
      'Volunteer days'
    ],
    postedAt: '2024-01-01T11:00:00Z',
    views: 198,
    applications: 14
  },
  {
    id: '16',
    slug: 'intern-software-engineer',
    title: 'Software Engineering Intern',
    company: companyMap.get('5')!,
    location: 'Chicago, IL',
    type: 'internship',
    remote: 'hybrid',
    salary: { min: 40000, max: 50000, currency: 'USD' },
    experience: 'entry',
    description: `Summer internship at FinStack! You'll work on real projects with experienced engineers.

This is a 12-week summer internship in Chicago.

## What You'll Do
- Work on team projects
- Learn from mentors
- Participate in team events
- Present your work
- Build a great project
- Network with professionals`,
    requirements: [
      'Currently pursuing BS/MS in CS',
      'Basic programming skills',
      'Eagerness to learn',
      'Good teamwork',
      'Problem-solving mindset',
      'Authorization to work in US'
    ],
    benefits: [
      'Competitive pay',
      'Housing stipend',
      'Mentorship program',
      'Team events',
      'Full-time conversion opportunity',
      'Learning resources'
    ],
    postedAt: '2023-12-28T10:00:00Z',
    views: 1456,
    applications: 156
  },
  {
    id: '17',
    slug: 'sales-engineer-commercemax',
    title: 'Sales Engineer',
    company: companyMap.get('8')!,
    location: 'Los Angeles, CA',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 100000, max: 140000, currency: 'USD' },
    experience: 'mid',
    description: `Help merchants succeed at CommerceMax. You'll combine technical knowledge with sales skills.

This is a hybrid role with travel.

## What You'll Do
- Demo products to prospects
- Understand client needs
- Create technical proposals
- Respond to RFPs
- Train sales team
- Attend conferences`,
    requirements: [
      '2+ years in pre-sales',
      'Technical background',
      'Presentation skills',
      'CRM experience',
      'E-commerce knowledge',
      'Travel willingness'
    ],
    benefits: [
      'Base + commission',
      'Health benefits',
      'Product discounts',
      'Travel budget',
      'Career growth',
      'Team events'
    ],
    postedAt: '2023-12-25T09:00:00Z',
    views: 287,
    applications: 21
  },
  {
    id: '18',
    slug: 'ux-writer-edusphere',
    title: 'UX Writer',
    company: companyMap.get('10')!,
    location: 'Portland, OR',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 90000, max: 120000, currency: 'USD' },
    experience: 'mid',
    description: `Shape the voice of EduSphere. You'll write content that helps students learn effectively.

This is a fully remote position.

## What You'll Do
- Write UI copy
- Create content guidelines
- Conduct user research
- Collaborate with designers
- Review content
- Maintain terminology`,
    requirements: [
      '2+ years of UX writing',
      'Portfolio of work',
      'User-centered approach',
      'Collaboration skills',
      'Attention to detail',
      'Education interest'
    ],
    benefits: [
      'Mission-driven work',
      'Flexible PTO',
      'Remote-first',
      'Learning budget',
      'Great team',
      'Growth opportunities'
    ],
    postedAt: '2023-12-20T14:00:00Z',
    views: 167,
    applications: 19
  },
  {
    id: '19',
    slug: 'blockchain-developer-finstack',
    title: 'Blockchain Developer',
    company: companyMap.get('5')!,
    location: 'Chicago, IL',
    type: 'full-time',
    remote: 'remote',
    salary: { min: 150000, max: 200000, currency: 'USD' },
    experience: 'senior',
    description: `Build the future of finance at FinStack. You'll work on blockchain-based payment solutions.

This is a remote-first position.

## What You'll Do
- Develop smart contracts
- Build DeFi products
- Work with EVM chains
- Ensure security
- Optimize gas costs
- Integrate with protocols`,
    requirements: [
      '4+ years blockchain experience',
      'Solidity expertise',
      'Smart contract security',
      'Web3.js/Ethers.js',
      'DeFi protocols knowledge',
      'Security mindset'
    ],
    benefits: [
      'Top compensation',
      'Annual bonus',
      'RSUs',
      'Health benefits',
      'Remote work',
      'Learning budget'
    ],
    postedAt: '2023-12-18T11:00:00Z',
    views: 1234,
    applications: 16
  },
  {
    id: '20',
    slug: 'customer-success-manager',
    title: 'Customer Success Manager',
    company: companyMap.get('2')!,
    location: 'New York, NY',
    type: 'full-time',
    remote: 'hybrid',
    salary: { min: 80000, max: 110000, currency: 'USD' },
    experience: 'mid',
    description: `Ensure customer success at DataForge. You'll build relationships and drive value for our clients.

This is a hybrid role in NYC.

## What You'll Do
- Onboard new customers
- Conduct training sessions
- Identify expansion opportunities
- Handle escalations
- Drive NPS
- Report to leadership`,
    requirements: [
      '2+ years in customer success',
      'Technical aptitude',
      'Communication skills',
      'CRM experience',
      'Data analytics knowledge',
      'Problem-solving'
    ],
    benefits: [
      'Competitive salary',
      'Bonus potential',
      'Health benefits',
      'Career growth',
      'Great culture',
      'Learning budget'
    ],
    postedAt: '2023-12-15T09:00:00Z',
    views: 234,
    applications: 28
  }
];

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find(job => job.slug === slug);
}

export function getJobsByCompany(companyId: string): Job[] {
  return jobs.filter(job => job.company.id === companyId);
}

export function getFeaturedJobs(): Job[] {
  return jobs.slice(0, 6);
}

export function getRecentJobs(): Job[] {
  return [...jobs].sort((a, b) => 
    new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );
}

export function getSimilarJobs(jobId: string, limit: number = 3): Job[] {
  const job = jobs.find(j => j.id === jobId);
  if (!job) return [];
  
  return jobs
    .filter(j => 
      j.id !== jobId && 
      (j.type === job.type || j.remote === job.remote || j.experience === job.experience)
    )
    .slice(0, limit);
}

