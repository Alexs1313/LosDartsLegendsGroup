import React from 'react';
import {DartsLegContentCard, type DartsLegContentCardItem} from './DartsLegContentCard';

type DartsLegHistoryCardProps = {
  article: DartsLegContentCardItem;
  onPress: () => void;
  onShare: () => void;
};

export function DartsLegHistoryCard({article, onPress, onShare}: DartsLegHistoryCardProps) {
  return <DartsLegContentCard item={article} onPress={onPress} onShare={onShare} />;
}
