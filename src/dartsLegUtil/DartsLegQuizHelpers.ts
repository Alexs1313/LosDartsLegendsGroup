import type {ImageSourcePropType} from 'react-native';
import {dartsLegImages} from '../dartsLegAssts';

export type DartsLegQuizMode = 'history' | 'legends' | 'mixed';
export type DartsLegQuizQuestionCount = 5 | 10;

export type DartsLegQuizQuestion = {
  id: string;
  category: string;
  mode: 'history' | 'legends';
  prompt: string;
  options: string[];
  correctIndex: number;
  image: ImageSourcePropType;
};

const CATEGORY_IMAGES: Record<string, ImageSourcePropType> = {
  'Tavern Origins': dartsLegImages.tavernOrigins,
  'Wooden Targets': dartsLegImages.woodenTargets,
  'Numbered Board': dartsLegImages.numberedBoard,
  'League Expansion': dartsLegImages.leagueExpansion,
  'Television Era': dartsLegImages.televisionEra,
  'Championship Growth': dartsLegImages.championshipGrowth,
  'Global Legends': dartsLegImages.globalPlayers,
  'Precision Records': dartsLegImages.precisionRecords,
  'Professional Evolution': dartsLegImages.professionalEvolution,
  'Modern Darts': dartsLegImages.modernDarts,
  'Eric Bristow': dartsLegImages.ericBristow,
  'Phil Taylor': dartsLegImages.philTaylor,
  'Raymond Barneveld': dartsLegImages.raymondBarneveld,
  'Michael Van Gerwen': dartsLegImages.michaelVanGerwen,
  'John Lowe': dartsLegImages.johnLowe,
  'Jocky Wilson': dartsLegImages.jockyWilson,
  'Gary Anderson': dartsLegImages.garyAnderson,
  'Peter Wright': dartsLegImages.peterWright,
  'Luke Littler': dartsLegImages.lukeLittler,
  'Michael Smith': dartsLegImages.michaelSmith,
};

function parseLine(
  line: string,
  category: string,
  mode: 'history' | 'legends',
  index: number,
): DartsLegQuizQuestion {
  const [prompt, ...optionParts] = line.split('|');
  const options = optionParts.map(part => part.replace(/\*/g, '').trim());
  const correctIndex = optionParts.findIndex(part => part.includes('*'));

  return {
    id: `${mode}-${category}-${index}`.replace(/\s+/g, '-').toLowerCase(),
    category,
    mode,
    prompt: prompt.trim(),
    options,
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    image: CATEGORY_IMAGES[category] ?? dartsLegImages.quizIntro,
  };
}

function buildCategory(
  category: string,
  mode: 'history' | 'legends',
  lines: string[],
): DartsLegQuizQuestion[] {
  return lines.map((line, index) => parseLine(line, category, mode, index));
}

function shuffleQuestions<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const quizQuestions: DartsLegQuizQuestion[] = [
  ...buildCategory('Tavern Origins', 'history', [
    'In which location did darts become especially popular?|British Pubs*|Train Stations|Libraries|Museums',
    'What helped early darts spread among communities?|Local Competitions*|Television Shows|Online Platforms|Mobile Apps',
    'What was one important feature of early darts culture?|Friendly Rivalries*|Professional Contracts|International Rankings|Corporate Sponsorships',
  ]),
  ...buildCategory('Wooden Targets', 'history', [
    'What was often used as an early darts target?|Tree Trunk*|Metal Plate|Glass Panel|Stone Wall',
    'What inspired later dartboard designs?|Growth Rings*|Brick Patterns|Road Signs|Clock Faces',
    'Why was standardization needed?|Different Regions Used Different Rules*|Too Many Competitors|Lack Of Darts|Poor Lighting',
    'What material was commonly used for early targets?|Wood*|Plastic|Aluminum|Concrete',
    'What became increasingly important in competition?|Accuracy*|Running Speed|Strength|Team Size',
    'Why did competitors want standard targets?|Fair Competition*|Larger Darts|Cheaper Equipment|Shorter Games',
  ]),
  ...buildCategory('Numbered Board', 'history', [
    'What innovation transformed darts strategy?|Numbered Dartboard*|Electronic Scoreboard|LED Lights|Digital Tickets',
    'What does the numbered layout reward?|Precision*|Strength|Speed|Luck',
    'What happens when competitors miss high-value areas?|Lower Scores*|Extra Turns|Bonus Points|Automatic Bonuses',
  ]),
  ...buildCategory('League Expansion', 'history', [
    'What helped organize regular competition?|Leagues*|Museums|Schools|Radio Stations',
    'Who often represented teams in leagues?|Clubs And Communities*|Airlines|Universities|Factories',
    'What system became common in league competition?|Rankings And Standings*|Draft Selection Wheel|Salary Cap|Trade Market',
  ]),
  ...buildCategory('Television Era', 'history', [
    'What helped darts reach millions of viewers?|Television Broadcasts*|Podcasts|Streaming Apps|Newspapers',
    'What happened to legend popularity during this era?|Legends Became Public Figures*|Legends Retired Early|Legends Left The Sport|Legends Competed Less',
    'What increased due to television exposure?|Sponsorship Opportunities*|Ticket Prices Only|Board Size|Match Duration',
  ]),
  ...buildCategory('Championship Growth', 'history', [
    'What became the center of professional darts?|World Championships*|Local Leagues|School Events|Exhibitions',
    'Why were championship victories important?|They Brought Prestige*|They Changed Rules|They Shortened Matches|They Removed Rankings',
    'What attracted fans to major championships?|Rivalries And Records*|Weather Forecasts|Equipment Sales|Travel Discounts',
  ]),
  ...buildCategory('Global Legends', 'history', [
    'What expanded darts beyond traditional regions?|International Participation*|Smaller Boards|Shorter Matches|New Uniforms',
    'What emerged as the sport grew globally?|New National Talents*|Fewer Competitions|Lower Standards|Fewer Fans',
    'What effect did global competition have?|Higher Standards*|Shorter Careers|Less Interest|Fewer Tournaments',
  ]),
  ...buildCategory('Precision Records', 'history', [
    'What often attracts attention in darts history?|Record-Breaking Performances*|New Uniform Colors|Arena Construction|Ticket Designs',
    'What motivates competitors to improve?|Existing Records*|Weather Changes|Board Shape|Audience Size',
    'What do exceptional records demonstrate?|Technical Skill*|Physical Strength|Running Ability|Teamwork',
  ]),
  ...buildCategory('Professional Evolution', 'history', [
    'What improved significantly in professional darts?|Training And Equipment*|Board Colors|Venue Size Only|Ticket Printing',
    'What helps competitors evaluate performance today?|Statistics And Analysis*|Coin Tosses|Weather Reports|Crowd Votes',
    'What attracts competitors worldwide?|Professional Opportunities*|Basic Access Equipment|Short Matches|Smaller Arenas',
  ]),
  ...buildCategory('Modern Darts', 'history', [
    'What defines modern darts?|Tradition And Innovation*|Only Technology|Only History|Only Entertainment',
    'What enhances spectator experiences today?|Advanced Technology*|Smaller Venues|Fewer Cameras|Shorter Boards',
    'What remains the key challenge in darts?|Precision And Focus*|Running Speed|Physical Strength|Team Size',
  ]),
  ...buildCategory('Eric Bristow', 'legends', [
    'How many world titles is Eric Bristow known for claiming?|Five*|Three|Seven|Ten',
    'What nickname was associated with Eric Bristow?|The Crafty Cockney*|The Flying Scot|The Power|Snakebite',
    'What helped Bristow influence future generations?|His Achievements And Leadership*|Equipment Design|Arena Construction|Broadcasting',
  ]),
  ...buildCategory('Phil Taylor', 'legends', [
    'How is Phil Taylor often described?|Greatest Darts Legend*|First Champion|Youngest Champion|Television Host',
    'What made Taylor difficult to defeat?|Consistency Under Pressure*|Fast Running|Team Support|Physical Strength',
    'What impact did Taylor have on darts?|Increased Popularity*|Reduced Competitions|Changed Board Shape|Ended Leagues',
  ]),
  ...buildCategory('Raymond Barneveld', 'legends', [
    'Which country is closely associated with Raymond van Barneveld?|Netherlands*|Scotland|England|Australia',
    'What was one of Barneveld\'s strengths?|Sportsmanship*|Board Manufacturing|Broadcasting|Coaching Only',
    'What did his success help achieve?|International Growth*|Smaller Tournaments|Reduced Media Coverage|Fewer Competitors',
  ]),
  ...buildCategory('Michael Van Gerwen', 'legends', [
    'What is Michael van Gerwen known for?|Powerful Scoring*|Commentary|Coaching|Equipment Design',
    'What helped him rise quickly?|Outstanding Performances*|Family Ownership|Team Events|Television Hosting',
    'How do fans often describe his competitive style?|Aggressive And Energetic*|Slow And Defensive|Casual|Predictable',
  ]),
  ...buildCategory('John Lowe', 'legends', [
    'What is John Lowe remembered for?|Long-Term Success*|Equipment Manufacturing|Arena Ownership|Commentary',
    'What quality earned him respect?|Professionalism*|Singing Talent|Coaching Only|Journalism',
    'What makes Lowe notable historically?|Competed Across Decades*|Youngest Champion Ever|Only Team Member|Board Inventor',
  ]),
  ...buildCategory('Jocky Wilson', 'legends', [
    'Which country was represented by Jocky Wilson?|Scotland*|Netherlands|Germany|Canada',
    'What made Wilson popular?|His Personality*|Board Design|Television Hosting|Arena Ownership',
    'What inspired many fans?|His Determination*|His Coaching Career|His Broadcasting Work|His Equipment Company',
  ]),
  ...buildCategory('Gary Anderson', 'legends', [
    'What is Gary Anderson known for?|Consistent Scoring*|Commentary|Equipment Design|Arena Management',
    'What quality helped Anderson succeed?|Composure Under Pressure*|Running Speed|Physical Strength|Team Support',
    'Which nation is associated with Anderson?|Scotland*|France|Spain|Belgium',
  ]),
  ...buildCategory('Peter Wright', 'legends', [
    'What makes Peter Wright instantly recognizable?|Colorful Hairstyles*|Gold Dartboards|Arena Ownership|Commentary',
    'What lesson is often associated with Wright\'s career?|Persistence Pays Off*|Speed Matters Most|Teamwork Secures Matches|Technology Is Everything',
    'What nickname is linked to Peter Wright?|Snakebite*|The Power|The Crafty Cockney|Barney',
  ]),
  ...buildCategory('Luke Littler', 'legends', [
    'Why did Luke Littler attract attention?|Exceptional Talent At A Young Age*|Board Invention|Commentary Career|Coaching Success',
    'What surprised many observers?|His Confidence*|His Height|His Equipment|His Uniform',
    'What does Littler represent?|New Generation Of Legends*|Retired Champions|Television Hosts|League Officials',
  ]),
  ...buildCategory('Michael Smith', 'legends', [
    'What is Michael Smith known for?|High Scoring Ability*|Commentary|Arena Ownership|Board Design',
    'What helped Smith achieve major success?|Persistence And Hard Work*|Family Business|Television Career|Coaching Only',
    'Why do fans enjoy his matches?|Exciting Competitive Style*|Comedy Performances|Music Shows|Equipment Reviews',
  ]),
];

export function buildQuizSession(
  mode: DartsLegQuizMode,
  count: DartsLegQuizQuestionCount,
): DartsLegQuizQuestion[] {
  const pool =
    mode === 'mixed'
      ? quizQuestions
      : quizQuestions.filter(question => question.mode === mode);

  const shuffled = shuffleQuestions(pool);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
