import {Share} from 'react-native';

type DartsLegShareableContent = {
  title: string;
  subtitle?: string;
  badge?: string;
  paragraphs: string[];
};

export async function dartsLegShareContent(content: DartsLegShareableContent) {
  const message = [
    content.title,
    content.badge ?? content.subtitle,
    '',
    ...content.paragraphs,
  ]
    .filter(Boolean)
    .join('\n\n');

  await Share.share({
    title: content.title,
    message,
  });
}
