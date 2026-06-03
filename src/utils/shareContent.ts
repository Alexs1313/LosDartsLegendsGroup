import {Share} from 'react-native';

type ShareableContent = {
  title: string;
  subtitle?: string;
  badge?: string;
  paragraphs: string[];
};

export async function shareContent(content: ShareableContent) {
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
