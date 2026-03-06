import { Company } from '@/lib/types';

export const companies: Company[] = [
  {
    id: '1',
    slug: 'techflow',
    name: 'TechFlow',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=techflow&backgroundColor=6366f1',
    industry: 'Software Development',
    size: '50-200',
    location: 'San Francisco, CA',
    description: 'TechFlow is building the next generation of cloud infrastructure tools. We believe in empowering developers to build faster, smarter, and more reliably. Our mission is to simplify complex workflows and make cloud computing accessible to everyone.',
    founded: 2019,
    website: 'https://techflow.io',
    benefits: ['Remote-first', 'Equity', 'Health insurance', '401k match', 'Unlimited PTO', 'Home office stipend'],
    openPositions: 12
  },
  {
    id: '2',
    slug: 'dataforge',
    name: 'DataForge',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=dataforge&backgroundColor=10b981',
    industry: 'Data Analytics',
    size: '200-500',
    location: 'New York, NY',
    description: 'DataForge transforms raw data into actionable insights. We help businesses of all sizes make data-driven decisions with our powerful analytics platform. Join us in democratizing data access.',
    founded: 2017,
    website: 'https://dataforge.com',
    benefits: ['Competitive salary', 'Health & dental', 'Stock options', 'Learning budget', 'Team events', 'Flexible hours'],
    openPositions: 8
  },
  {
    id: '3',
    slug: 'greenwave',
    name: 'GreenWave Energy',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=greenwave&backgroundColor=22c55e',
    industry: 'Clean Energy',
    size: '100-200',
    location: 'Austin, TX',
    description: 'GreenWave Energy is revolutionizing the renewable energy sector. We develop innovative solar and wind solutions that power homes and businesses around the world. Be part of the sustainability revolution!',
    founded: 2020,
    website: 'https://greenwave.energy',
    benefits: ['Mission-driven work', 'Green office', 'Transit pass', 'Gym membership', 'Parental leave', 'Sabbatical program'],
    openPositions: 5
  },
  {
    id: '4',
    slug: 'neuralink-solutions',
    name: 'Neuralink Solutions',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=neuralink&backgroundColor=8b5cf6',
    industry: 'Artificial Intelligence',
    size: '10-50',
    location: 'Boston, MA',
    description: 'At Neuralink Solutions, we\'re pushing the boundaries of AI and machine learning. Our cutting-edge research powers products used by millions worldwide. Join our small but mighty team of world-class researchers.',
    founded: 2021,
    website: 'https://neuralinks.ai',
    benefits: ['Research budget', 'Conference attendance', 'Publication support', 'Flexible schedule', 'Stock options', 'Catered meals'],
    openPositions: 3
  },
  {
    id: '5',
    slug: 'finstack',
    name: 'FinStack',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=finstack&backgroundColor=f59e0b',
    industry: 'FinTech',
    size: '200-500',
    location: 'Chicago, IL',
    description: 'FinStack is modernizing financial services for the digital age. Our platform processes billions in transactions daily, serving over 500 enterprise clients. Security, scalability, and innovation are our core values.',
    founded: 2018,
    website: 'https://finstack.io',
    benefits: ['Top-tier compensation', 'Annual bonus', 'Health benefits', 'RSUs', 'Professional development', 'Work from anywhere'],
    openPositions: 15
  },
  {
    id: '6',
    slug: 'healthbridge',
    name: 'HealthBridge',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=healthbridge&backgroundColor=ef4444',
    industry: 'Healthcare Tech',
    size: '500-1000',
    location: 'Seattle, WA',
    description: 'HealthBridge connects patients with healthcare providers seamlessly. Our telemedicine platform has facilitated over 10 million consultations. Help us make healthcare accessible to everyone, everywhere.',
    founded: 2015,
    website: 'https://healthbridge.care',
    benefits: ['Full healthcare coverage', 'Mental health support', 'Wellness programs', 'Childcare assistance', 'Retirement plan', 'Paid volunteer days'],
    openPositions: 20
  },
  {
    id: '7',
    slug: 'quantumdynamics',
    name: 'Quantum Dynamics',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=quantum&backgroundColor=06b6d4',
    industry: 'Quantum Computing',
    size: '50-200',
    location: 'Denver, CO',
    description: 'Quantum Dynamics is at the forefront of quantum computing research. We\'re solving problems that classical computers can\'t handle. Be part of the next computing revolution!',
    founded: 2022,
    website: 'https://quantumdynamics.tech',
    benefits: ['Cutting-edge tech', 'PhD sponsorship', 'Publication opportunities', 'Collaborations with universities', 'Premium equipment', 'Relocation support'],
    openPositions: 6
  },
  {
    id: '8',
    slug: 'ecommercemax',
    name: 'CommerceMax',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=commercemax&backgroundColor=ec4899',
    industry: 'E-commerce',
    size: '500-1000',
    location: 'Los Angeles, CA',
    description: 'CommerceMax powers online stores for thousands of merchants. Our all-in-one platform handles everything from payments to shipping. Join us in shaping the future of retail!',
    founded: 2016,
    website: 'https://commercemax.com',
    benefits: ['Performance bonus', 'Product discounts', 'Free merch', 'Team trips', 'Hackathons', 'Career growth'],
    openPositions: 18
  },
  {
    id: '9',
    slug: 'cyberguard',
    name: 'CyberGuard',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=cyberguard&backgroundColor=14b8a6',
    industry: 'Cybersecurity',
    size: '100-200',
    location: 'Washington, DC',
    description: 'CyberGuard protects businesses from evolving cyber threats. Our security solutions safeguard critical infrastructure for government and enterprise clients. Security is our passion.',
    founded: 2019,
    website: 'https://cyberguard.security',
    benefits: ['Clearance path', 'Training certifications', 'Incident response bonus', 'On-call compensation', 'Fully remote', 'Equipment budget'],
    openPositions: 9
  },
  {
    id: '10',
    slug: 'edusphere',
    name: 'EduSphere',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=edusphere&backgroundColor=f97316',
    industry: 'EdTech',
    size: '50-100',
    location: 'Portland, OR',
    description: 'EduSphere is transforming education through technology. Our learning platform serves students and educators in over 50 countries. Make a difference in lives through edtech innovation!',
    founded: 2020,
    website: 'https://edusphere.education',
    benefits: ['Impact-driven', 'Flexible PTO', 'Education reimbursement', 'Summer Fridays', 'Remote-first', 'Learning stipend'],
    openPositions: 7
  },
  {
    id: '11',
    slug: 'autonomous-mobility',
    name: 'Autonomous Mobility',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=autonomous&backgroundColor=3b82f6',
    industry: 'Automotive',
    size: '200-500',
    location: 'Detroit, MI',
    description: 'Autonomous Mobility is building the future of transportation. Our self-driving technology is making roads safer and mobility more accessible. Join the autonomous revolution!',
    founded: 2018,
    website: 'https://autonomousmobility.io',
    benefits: ['Free charging', 'Vehicle discount', 'Simulation budget', 'Safety training', 'Stock options', 'Relocation bonus'],
    openPositions: 14
  },
  {
    id: '12',
    slug: 'spacefrontier',
    name: 'SpaceFrontier',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=spacefrontier&backgroundColor=0ea5e9',
    industry: 'Aerospace',
    size: '10-50',
    location: 'Houston, TX',
    description: 'SpaceFrontier is making space accessible to humanity. From satellite deployment to lunar missions, we\'re pushing the boundaries of what\'s possible. Your work will literally be out of this world!',
    founded: 2021,
    website: 'https://spacefrontier.space',
    benefits: ['Mission-driven', 'Launch visits', 'Industry connections', 'Patent bonus', 'Zero-g training', 'Premium snacks'],
    openPositions: 4
  }
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find(company => company.slug === slug);
}

export function getFeaturedCompanies(): Company[] {
  return companies.slice(0, 6);
}

export function getCompaniesByIndustry(industry: string): Company[] {
  return companies.filter(company => company.industry === industry);
}

export function getAllIndustries(): string[] {
  const industries = companies.map(c => c.industry);
  return Array.from(new Set(industries));
}

