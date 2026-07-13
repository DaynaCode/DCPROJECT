/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'about' | 'services' | 'works' | 'contact' | 'casestudy';

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  client: string;
  description: string;
  tags: string[];
}

export interface CaseStudy extends Project {
  challenge: string;
  approach: string;
  processSteps: {
    title: string;
    description: string;
  }[];
  metrics: {
    label: string;
    value: string;
  }[];
  gallery: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  details: string[];
  image?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
