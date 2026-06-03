import React from 'react';
import {ContentCard, type ContentCardItem} from './ContentCard';

type HistoryCardProps = {
  article: ContentCardItem;
  onPress: () => void;
  onShare: () => void;
};

export function HistoryCard({article, onPress, onShare}: HistoryCardProps) {
  return <ContentCard item={article} onPress={onPress} onShare={onShare} />;
}
