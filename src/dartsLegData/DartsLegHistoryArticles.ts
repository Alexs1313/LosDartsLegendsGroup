import type {ImageSourcePropType} from 'react-native';
import {dartsLegImages} from '../dartsLegAssts';

export type DartsLegHistoryArticle = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  paragraphs: string[];
};

export const dartsLegHistoryArticles: DartsLegHistoryArticle[] = [
  {
    id: 'tavern-origins',
    title: 'Tavern Origins',
    subtitle: 'Early pub competition tradition',
    image: dartsLegImages.tavernOrigins,
    paragraphs: [
      'Darts began as a popular pastime in taverns and gathering places. Competitors met in friendly matches using simple targets and handmade darts. Over time, local competitions became common in many communities. These early games helped establish the foundations of the modern sport.',
      'The game was valued because it required skill rather than physical strength. Competitors of different ages could meet on equal terms. Friendly rivalries often developed between neighboring venues. This social aspect contributed to the game\'s growing popularity.',
      'As participation increased, communities began creating shared rules. Consistent targets and scoring systems slowly emerged. Organized competitions became more common each year. These developments paved the way for modern tournaments.',
    ],
  },
  {
    id: 'wooden-targets',
    title: 'Wooden Targets',
    subtitle: 'Primitive boards before standardization',
    image: dartsLegImages.woodenTargets,
    paragraphs: [
      'Early darts were often thrown at wooden targets instead of modern dartboards. Different regions used different board designs and scoring methods. This made competition between communities difficult. Competitors frequently adapted to local rules.',
      'Tree trunks were sometimes used because their natural rings created scoring zones. These patterns inspired later board designs. Competitors developed strategies based on available target layouts. Accuracy became increasingly important.',
      'As the sport expanded, competitors sought greater consistency. Standardized boards improved fairness between matches. Organized competitions became easier to manage. This transition helped darts grow into a recognized sport.',
    ],
  },
  {
    id: 'numbered-board',
    title: 'Numbered Board',
    subtitle: 'Modern scoring system emerges',
    image: dartsLegImages.numberedBoard,
    paragraphs: [
      'One of the most important milestones in darts history was the creation of the numbered dartboard. The arrangement of numbers rewarded precision while penalizing inaccurate throws. This design remains widely used today. It transformed the game\'s strategic depth.',
      'Competitors could no longer rely on aiming near high-value areas. Small mistakes often resulted in significantly lower scores. The board encouraged concentration and consistent technique. Many aspects of modern competition stem from this innovation.',
      'The design quickly gained acceptance among competitors and organizers. Competitions became more standardized and easier to compare. The board helped unify the sport across different regions. Its influence remains visible in every modern match.',
    ],
  },
  {
    id: 'league-expansion',
    title: 'League Expansion',
    subtitle: 'Organized competition becomes popular',
    image: dartsLegImages.leagueExpansion,
    paragraphs: [
      'As interest in darts increased, organized leagues began appearing in many areas. Teams represented clubs, venues, and local communities. Regular schedules encouraged consistent participation. Competition became more structured and engaging.',
      'Leagues introduced rankings, standings, and seasonal championships. Competitors gained opportunities to improve through frequent matches. New talent emerged through local competitions. Community support helped strengthen the sport.',
      'The league system created a pathway from casual matches to serious competition. Strong performers earned recognition among peers. Larger tournaments became possible thanks to established league networks. These developments helped elevate darts nationally and internationally.',
    ],
  },
  {
    id: 'television-era',
    title: 'Television Era',
    subtitle: 'Broadcasts attract wider audiences',
    image: dartsLegImages.televisionEra,
    paragraphs: [
      'The arrival of televised darts brought the sport to millions of viewers. Spectators could follow matches from home and learn more about the legends. Major tournaments gained increased visibility. Public interest grew rapidly.',
      'Television highlighted the excitement and precision of professional darts. Close matches attracted large audiences. Legends became recognizable public figures. Their achievements inspired new generations of competitors.',
      'Broadcast coverage also encouraged sponsors and event organizers. Prize pools increased and tournaments expanded. Professional standards improved across the sport. The television era transformed darts into a global spectacle.',
    ],
  },
  {
    id: 'championship-growth',
    title: 'Championship Growth',
    subtitle: 'Major tournaments gain prestige',
    image: dartsLegImages.championshipGrowth,
    paragraphs: [
      'World championship events became central to professional darts. Elite competitors traveled from different countries to participate. Victories at these tournaments carried significant prestige. Fans closely followed each year\'s competition.',
      'Championships provided memorable moments and dramatic finishes. Records were established and broken over time. Rivalries between featured legends attracted considerable attention. These stories helped shape darts history.',
      'The continued success of major tournaments strengthened the sport worldwide. More competitors pursued professional careers. International participation steadily increased. Championship events remain highlights of the darts calendar.',
    ],
  },
  {
    id: 'global-players',
    title: 'Global Legends',
    subtitle: 'International talent joins competition',
    image: dartsLegImages.globalPlayers,
    paragraphs: [
      'Darts gradually expanded beyond its traditional strongholds. Competitors from many countries began meeting at the highest levels. International tournaments showcased different competitive styles. The sport developed a truly global identity.',
      'Growing participation introduced new audiences to darts. National organizations supported talent development programs. Talented competitors emerged from regions previously underrepresented. Diversity enriched the competitive landscape.',
      'Global competition increased overall standards within the sport. Competitors constantly adapted and improved. International success became a major goal for professionals. This worldwide growth continues today.',
    ],
  },
  {
    id: 'precision-records',
    title: 'Precision Records',
    subtitle: 'Remarkable achievements inspire fans',
    image: dartsLegImages.precisionRecords,
    paragraphs: [
      'Throughout darts history, competitors have achieved extraordinary records. High-scoring performances and impressive averages captured public attention. These accomplishments demonstrated the sport\'s technical demands. Fans celebrated exceptional displays of skill.',
      'Records often motivated competitors to improve their own performances. Training methods became increasingly sophisticated. Competitors focused on consistency and mental preparation. The pursuit of excellence drove innovation within the sport.',
      'Many records became defining moments in darts history. They inspired discussions among competitors and spectators alike. New generations continue striving to surpass previous achievements. Record-breaking performances remain a key attraction.',
    ],
  },
  {
    id: 'professional-evolution',
    title: 'Professional Evolution',
    subtitle: 'Sport reaches new standards',
    image: dartsLegImages.professionalEvolution,
    paragraphs: [
      'Professional darts has evolved significantly over the decades. Training routines, equipment quality, and tournament organization have improved. Competitors now prepare with greater focus and discipline. Competitive standards continue to rise.',
      'Advances in technology contributed to this development. Equipment became more consistent and reliable. Statistical analysis helped competitors evaluate performance. Preparation became more strategic than ever before.',
      'The professional environment attracts talented competitors from around the world. Larger audiences follow major events. The sport continues adapting to modern expectations. This evolution ensures ongoing growth and relevance.',
    ],
  },
  {
    id: 'modern-darts',
    title: 'Modern Darts',
    subtitle: 'Tradition meets contemporary competition',
    image: dartsLegImages.modernDarts,
    paragraphs: [
      'Today\'s darts combines historical traditions with modern innovation. Competitors meet in professional arenas while maintaining many elements of the game\'s heritage. Fans appreciate both the sport\'s history and its future potential. This balance contributes to its lasting appeal.',
      'Modern tournaments feature advanced production and global audiences. Technology enhances viewing experiences for spectators. Competition remains intense at every level. New talent constantly emerges to challenge established stars.',
      'Despite these changes, the core challenge remains the same. Precision, focus, and consistency continue to determine success. The sport\'s rich history remains visible in every match. Darts continues inspiring competitors around the world.',
    ],
  },
];

export function dartsLegGetHistoryArticle(id: string): DartsLegHistoryArticle | undefined {
  return dartsLegHistoryArticles.find(article => article.id === id);
}
