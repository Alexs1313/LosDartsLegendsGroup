import React, {useMemo, useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {IconButton} from '../components/IconButton';
import {MainGradientLayout} from '../components/MainGradientLayout';
import {ScreenHeader} from '../components/ScreenHeader';
import {TimelineYearPicker} from '../components/TimelineYearPicker';
import {timelineDecades} from '../data/timelineDecades';
import {colors, metrics} from '../theme/theme';
import {shareContent} from '../utils/shareContent';
import {isScrollableScreenHeader} from '../utils/scrollableHeader';
import {BackgroundScreen} from '../components/BackgroundScreen';

const DEFAULT_YEAR = '1970';

export function TimelineScreen() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_YEAR);

  const years = useMemo(() => timelineDecades.map(entry => entry.year), []);

  const decade = useMemo(
    () =>
      timelineDecades.find(entry => entry.year === selectedYear) ??
      timelineDecades[0],
    [selectedYear],
  );

  const header = <ScreenHeader title="Timeline" />;

  return (
    <MainGradientLayout>
      {!isScrollableScreenHeader && header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {isScrollableScreenHeader && header}
        <View style={styles.body}>
          <View style={styles.cardScroll}>
            <View style={styles.card}>
              <Text style={styles.year}>{decade.year}</Text>
              <Image
                source={decade.image}
                style={styles.image}
                resizeMode="cover"
              />
              <Text style={styles.paragraph}>{decade.paragraphs[0]}</Text>
              <View style={styles.shareRow}>
                <IconButton
                  label="↗"
                  onPress={() =>
                    shareContent({
                      title: `Darts Timeline — ${decade.year}`,
                      subtitle: decade.year,
                      paragraphs: decade.paragraphs,
                    })
                  }
                />
              </View>
            </View>
          </View>

          <View style={styles.yearPickerDock}>
            <TimelineYearPicker
              years={years}
              selectedYear={selectedYear}
              onSelect={setSelectedYear}
            />
          </View>
        </View>
      </ScrollView>
    </MainGradientLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: metrics.listPadding,
    paddingTop: 14,
    paddingBottom: 4,
  },
  yearPickerDock: {
    width: '100%',
    paddingBottom: 4,
  },
  cardScroll: {
    flex: 1,
  },
  cardScrollContent: {
    flexGrow: 1,
  },
  card: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.cardMuted,
    borderRadius: metrics.cardRadius,
    padding: 15.5,
    minHeight: 420,
  },
  year: {
    color: colors.gold,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 36,
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: 304,
    borderRadius: metrics.imageRadius,
    backgroundColor: colors.cardMuted,
    marginBottom: 14,
  },
  paragraph: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 23.8,
    marginTop: 14,
    marginBottom: 8,
  },
  shareRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 'auto',
    paddingTop: 8,
  },
});
