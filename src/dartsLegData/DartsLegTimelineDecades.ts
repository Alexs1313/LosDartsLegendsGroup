import type {ImageSourcePropType} from 'react-native';
import {dartsLegImages} from '../dartsLegAssts';

export type TimelineDecade = {
  year: string;
  image: ImageSourcePropType;
  paragraphs: string[];
};

export const dartsLegTimelineDecades: TimelineDecade[] = [
  {
    year: '1950',
    image: dartsLegImages.year1950,
    paragraphs: [
      'During the 1950s, darts remained a popular pastime in British pubs. Most competitors met at the local level. Rules gradually became more standardized across different regions.',
      'Many pubs organized regular tournaments for their customers. The number of amateur leagues continued to grow. This period helped establish the foundations of modern darts culture.',
    ],
  },
  {
    year: '1960',
    image: dartsLegImages.year1960,
    paragraphs: [
      'In the 1960s, darts continued to gain popularity throughout the United Kingdom. More organized competitions began to appear. Competition between legends became increasingly serious.',
      'Local darts associations became more active. Dartboards and darts themselves continued to improve. The sport became more recognizable beyond traditional pub settings.',
    ],
  },
  {
    year: '1970',
    image: dartsLegImages.year1970,
    paragraphs: [
      'During the 1970s, darts began attracting attention from national media. Larger tournaments drew increasing numbers of participants. Well-known legends started gaining popularity among fans.',
      'The number of regional championships continued to grow. Organizers improved tournament structures and formats. These developments helped prepare the sport for future professional growth.',
    ],
  },
  {
    year: '1980',
    image: dartsLegImages.year1980,
    paragraphs: [
      'The 1980s are often referred to as the golden era of darts. Television broadcasts greatly increased the sport\'s popularity. Major tournaments began attracting thousands of spectators.',
      'Many legendary figures emerged during this period. Large championships became regular events on the calendar. Darts gained recognition on an international scale.',
    ],
  },
  {
    year: '1990',
    image: dartsLegImages.year1990,
    paragraphs: [
      'During the 1990s, professional darts underwent significant changes. New organizations helped shape the modern tournament structure. Competition among featured legends became even stronger.',
      'These developments helped attract new audiences to the sport. Events became increasingly professional. Darts gradually expanded its presence around the world.',
    ],
  },
  {
    year: '2000',
    image: dartsLegImages.year2000,
    paragraphs: [
      'The beginning of the new millennium brought significant growth in international competition. Competitors from new countries joined major tournaments. The overall standard of competition continued to improve.',
      'Conditions for professional athletes became much better. Prize funds and media attention increased considerably. Darts became one of the most popular individual sports in the United Kingdom.',
    ],
  },
  {
    year: '2010',
    image: dartsLegImages.year2010,
    paragraphs: [
      'In the 2010s, darts began filling large arenas around the world. The atmosphere at tournaments became an important part of the experience. Tickets for major championships often sold out well in advance.',
      'A new generation of legends introduced fresh rivalries. International competition continued to increase. The sport reached record levels of popularity.',
    ],
  },
  {
    year: '2020',
    image: dartsLegImages.year2020,
    paragraphs: [
      'In the 2020s, darts has continued to grow through digital platforms. Fans can follow tournaments from almost anywhere in the world. Young talents are gaining recognition more quickly than ever before.',
      'International championships continue to expand. Interest in the sport is growing among new audiences. Darts remains one of the most dynamic competitive sports today.',
    ],
  },
];
