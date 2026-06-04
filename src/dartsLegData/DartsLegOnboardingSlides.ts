import {dartsLegImages} from '../dartsLegAssts';
import type {ImageSourcePropType} from 'react-native';

export type OnboardingSlide = {
  id: string;
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
  ctaLabel: string;
};

export const dartsLegOnboardingSlides: OnboardingSlide[] = [
  {
    id: 'welcome',
    image: dartsLegImages.onboard1,
    title: 'Welcome to Darts Legends',
    subtitle: 'Explore the history and traditions of darts.',
    ctaLabel: 'Continue',
  },
  {
    id: 'champions',
    image: dartsLegImages.onboard2,
    title: 'Meet the Champions',
    subtitle: 'Learn about the legends who shaped the sport.',
    ctaLabel: 'Continue',
  },
  {
    id: 'timeline',
    image: dartsLegImages.onboard3,
    title: 'Follow the Timeline',
    subtitle: 'Discover important moments across decades.',
    ctaLabel: 'Continue',
  },
  {
    id: 'learn',
    image: dartsLegImages.onboard4,
    title: 'Quiz and Learn',
    subtitle: 'Test your knowledge with quizzes and challenges.',
    ctaLabel: 'Get Started',
  },
];
