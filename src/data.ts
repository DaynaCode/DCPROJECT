/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CaseStudy, TeamMember, ServiceItem, ProcessStep, TimelineEvent } from './types';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Brand Strategy',
    description: 'We shape distinct voices and conceptual foundations that help progressive companies lead their markets.',
    details: [
      'Strategic Brand Positioning',
      'Verbal Identity & Messaging',
      'Visual Identity Systems',
      'Brand Guidelines & Asset Kits'
    ],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    number: '02',
    title: 'UI/UX Design',
    description: 'We construct beautiful, intuitive digital systems balancing high editorial aesthetics with absolute functional performance.',
    details: [
      'Digital Product Strategy',
      'User Journey & Information Architecture',
      'High-Fidelity Interface Design',
      'Dynamic Prototypes & Design Systems'
    ],
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80'
  },
  {
    number: '03',
    title: 'Web Development',
    description: 'We engineer blazingly fast, secure full-stack applications with modular code architectures and pristine performance.',
    details: [
      'Frontend Engineering',
      'Modern CMS & Headless Architectures',
      'Interactive WebGL & Custom Canvas',
      'Performance Optimization & Clean Code'
    ],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  },
  {
    number: '04',
    title: 'Creative Technology',
    description: 'We bridge the gap between physical spaces, digital products, and emerging technologies like interactive installations and real-time 3D.',
    details: [
      'Interactive Installations',
      'Real-time 3D & WebGL Experiences',
      'Dynamic Typography Systems',
      'Generative Graphics & Audio Integration'
    ],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80'
  }
];

export const PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We immerse ourselves in your world to uncover Core truths, market gaps, and technical opportunities.'
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'We establish a bulletproof conceptual framework, setting the creative direction and functional metrics.'
  },
  {
    number: '03',
    title: 'Design',
    description: 'We craft the aesthetics, typography, visual layouts, and transitions in highly refined iterative loops.'
  },
  {
    number: '04',
    title: 'Development',
    description: 'We implement high-performance, responsive codebases utilizing standard modular practices and micro-interactions.'
  },
  {
    number: '05',
    title: 'Launch',
    description: 'We deploy the high-fidelity ecosystem with complete performance audit, and ensure long-term scalability.'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Evelyn Vanz',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't2',
    name: 'Marcus Kael',
    role: 'Design Director',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't3',
    name: 'Siddharth Sen',
    role: 'Head of Technology',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 't4',
    name: 'Elena Rostova',
    role: 'Lead Experience Engineer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2021',
    title: 'Studio Foundation',
    description: 'Founded with a tight squad of 3 designers aiming to redefine Swiss editorial digital design.'
  },
  {
    year: '2023',
    title: 'Expanding Horizons',
    description: 'Introduced Creative Technology department, marrying high-end visual layout with WebGL graphics.'
  },
  {
    year: '2025',
    title: 'Global Presence',
    description: 'Partnered with Fortune 500 companies and progressive global startups, winning 4 Awwwards.'
  },
  {
    year: '2026',
    title: 'Future Standard',
    description: 'Established research lab exploring generative systems, tactile design interactions, and modular web interfaces.'
  }
];

export const PROJECTS: CaseStudy[] = [
  {
    id: 'aura-cosmetics',
    title: 'Aura Essentials',
    category: 'Branding',
    year: '2026',
    image: '/src/assets/images/project_creative_tech_1783939914988.jpg',
    client: 'Aura Skincare Inc.',
    description: 'A premium visual identity and physical product packaging ecosystem engineered for organic skincare, celebrating absolute pure typographic form and stone textures.',
    tags: ['Visual Identity', 'Product Mockups', 'Art Direction', 'Packaging Design'],
    challenge: 'Aura Skincare wanted to stand out in a highly saturated organic skincare market. The challenge was to communicate absolute luxury, premium purity, and organic stone-crafted authenticity without resorting to traditional pastel green and flowery aesthetics.',
    approach: 'We developed a Swiss modernist brand identity featuring bold, stark layout structures paired with rich, raw stone textures. We crafted custom dark glass packaging with deeply debossed, clean typography, establishing an immediate tactile connection with users.',
    processSteps: [
      {
        title: 'Tactile Investigation',
        description: 'Studied raw natural materials, obsidian stone, and luxury dark glass elements to discover the perfect light-absorbing texture.'
      },
      {
        title: 'Typographic Restraint',
        description: 'Crafted a custom serif-sans pairing with generous tracking to anchor the labels with architectural composure.'
      },
      {
        title: 'Sustainable Luxury',
        description: 'Engineered refillable premium dark glass canisters paired with high-end, embossed fine-grain cardboard packaging.'
      }
    ],
    metrics: [
      { label: 'Market Interest Increase', value: '+142%' },
      { label: 'Retail Pre-orders Sold Out', value: '48 Hrs' },
      { label: 'Organic Social Mentions', value: '+300k' }
    ],
    gallery: [
      '/src/assets/images/project_creative_tech_1783939914988.jpg',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'vanguard-system',
    title: 'Vanguard System',
    category: 'Digital Products',
    year: '2025',
    image: '/src/assets/images/project_web_design_1783939896652.jpg',
    client: 'Vanguard Group',
    description: 'A cutting-edge algorithmic dashboard designed for high-net-worth real-time asset monitoring, merging complex analytics with premium glassmorphism layouts.',
    tags: ['UI/UX Design', 'Interaction System', 'Data Visualization', 'High-Fidelity Dashboard'],
    challenge: 'High-frequency algorithmic trading dashboards are notoriously cluttered and difficult to navigate. Vanguard required an ecosystem that presents deep complex analytics in a premium, calm, and highly scannable layout suitable for executive oversight.',
    approach: 'We deployed a high-contrast dark visual interface utilizing layered glass cards and subtle glowing accent indicators. The layout prioritizes core metrics using editorial typography, and transitions between data views occur via liquid fluid-like animations.',
    processSteps: [
      {
        title: 'Cognitive Load Audit',
        description: 'Interviewed dozens of elite portfolio managers to isolate the critical data items they monitor in the first 2 seconds.'
      },
      {
        title: 'Aesthetic Blueprinting',
        description: 'Developed a custom visual style using deep obsidian layers, glowing indicators, and clean JetBrains Mono numbers.'
      },
      {
        title: 'Micro-Interaction Polish',
        description: 'Stitched beautiful spring physics to chart transitions, tooltips, and canvas grids for maximum tactile satisfaction.'
      }
    ],
    metrics: [
      { label: 'Decision Velocity', value: '-35%' },
      { label: 'Platform Engagement', value: '+88%' },
      { label: 'User Onboarding Time', value: '15 Min' }
    ],
    gallery: [
      '/src/assets/images/project_web_design_1783939896652.jpg',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'nomad-editorial',
    title: 'Nomad Editorial',
    category: 'Branding',
    year: '2026',
    image: '/src/assets/images/project_branding_1783939880957.jpg',
    client: 'Nomad Collective',
    description: 'A tactile physical stationery and digital journal ecosystem balancing premium editorial typography with raw concrete imagery and minimal design layouts.',
    tags: ['Stationery Design', 'Creative Direction', 'Digital Editorial', 'Tactile Packaging'],
    challenge: 'Nomad Collective needed to unify their high-end physical travel artifacts with an online narrative space that captures the slow, organic, raw nature of mindful travels.',
    approach: 'We designed a physical print kit featuring premium textured fine-grain paper, and mirrored its typography and spacious layouts in an online editorial experience. High-contrast negative space and architectural compositions anchor the identity.',
    processSteps: [
      {
        title: 'Material Calibration',
        description: 'Sourced post-consumer recycled fiber-rich stock with rich tactile micro-grains that feels raw and substantial.'
      },
      {
        title: 'Editorial Layout Grid',
        description: 'Engineered an asymmetrical layout system that mimics high-end physical architectural journals in a fully fluid digital space.'
      },
      {
        title: 'Interactive Narrative',
        description: 'Built customized page-flip transitions and smooth parallax image zooms that emphasize editorial focus.'
      }
    ],
    metrics: [
      { label: 'Print Sales Increase', value: '+210%' },
      { label: 'Session Duration', value: '4:15 Min' },
      { label: 'Brand Loyalty Index', value: '96/100' }
    ],
    gallery: [
      '/src/assets/images/project_branding_1783939880957.jpg',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'monolith-pavilion',
    title: 'Monolith Pavilion',
    category: 'Web',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    client: 'Monolith Architectural Studio',
    description: 'An immersive virtual exploration of a brutalist concrete pavilion, incorporating advanced fluid navigation, parallax structures, and organic environmental design.',
    tags: ['Web Engineering', 'Interaction Design', 'Architectural Portfolio', 'Motion Tech'],
    challenge: 'Monolith wanted to showcase their physical concrete architecture globally. Static photographs could not convey the scale, shadow depths, and physical resonance of their spaces.',
    approach: 'We built an interactive, motion-first digital exhibition that uses high-end CSS parallaxes, scroll-triggered architectural grids, and dramatic dark-mode layouts to replicate walking through their concrete corridors.',
    processSteps: [
      {
        title: 'Scale Representation',
        description: 'Utilized ultra-wide crop ratios and dramatic screen-filling images to simulate the massive, cavernous feel of brutalist structures.'
      },
      {
        title: 'Interactive Lighting',
        description: 'Engineered scroll-bound contrast shifts, letting users interactively shift the shadow cast across concrete surfaces.'
      },
      {
        title: 'Pristine Code Architecture',
        description: 'Optimized heavy assets and loaded modules dynamically, securing sub-second load times on mobile devices.'
      }
    ],
    metrics: [
      { label: 'Creative Industry Awards', value: '3 x Gold' },
      { label: 'Unique Site Visitors', value: '1.2M' },
      { label: 'Client Inquiries', value: '+175%' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ]
  }
];
