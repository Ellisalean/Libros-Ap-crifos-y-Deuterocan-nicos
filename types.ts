import React from 'react';

export enum Section {
  INTRO = 'intro',
  CANON = 'canon',
  HISTORY = 'history',
  BOOKS = 'books',
  THEOLOGY = 'theology'
}

export interface Slide {
  id: string;
  title: string;
  content: React.ReactNode; // Can be text, components, or HTML
}

export interface SectionData {
  id: Section;
  title: string;
  slides: Slide[];
  quiz?: QuizQuestion[];
}

export interface BookData {
  id: string;
  title: string;
  category: 'Historia' | 'Sabiduría' | 'Profecía' | 'Adición';
  date: string;
  summary: string;
  details: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  details: string; // Extended information
  imageUrl: string; // URL for the image
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}