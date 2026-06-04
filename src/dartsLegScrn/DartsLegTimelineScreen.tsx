import React, {useMemo, useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {DartsLegIconButton} from '../dartsLegCpnnts/DartsLegIconButton';
import {DartsLegMainGradientLayout} from '../dartsLegCpnnts/DartsLegMainGradientLayout';
import {DartsLegScreenHeader} from '../dartsLegCpnnts/DartsLegScreenHeader';
import {DartsLegTimelineYearPicker} from '../dartsLegCpnnts/DartsLegTimelineYearPicker';
import {dartsLegTimelineDecades} from '../dartsLegData/DartsLegTimelineDecades';
import {dartsLegColors, dartsLegMetrics} from '../dartsLegThm/DartsLegTheme';
import {dartsLegShareContent} from '../dartsLegUtil/DartsLegShareContent';
import {dartsLegIsScrollableScreenHeader} from '../dartsLegUtil/DartsLegScrollableHeader';
import {DartsLegBackgroundScreen} from '../dartsLegCpnnts/DartsLegBackgroundScreen';

const DEFAULT_YEAR = '1970';

export function DartsLegTimelineScreen() {
  const [selectedYear, setSelectedYear] = useState(DEFAULT_YEAR);

  const years = useMemo(() => dartsLegTimelineDecades.map(entry => entry.year), []);

  const decade = useMemo(
    () =>
      dartsLegTimelineDecades.find(entry => entry.year === selectedYear) ??
      dartsLegTimelineDecades[0],
    [selectedYear],
  );

  const header = <DartsLegScreenHeader title="Timeline" />;

  return (
    <DartsLegMainGradientLayout>
      {!dartsLegIsScrollableScreenHeader && header}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        {dartsLegIsScrollableScreenHeader && header}
        <View style={styles.dartsLegBody}>
          <View style={styles.dartsLegCardScroll}>
            <View style={styles.dartsLegCard}>
              <Text style={styles.dartsLegYear}>{decade.year}</Text>
              <Image
                source={decade.image}
                style={styles.dartsLegImage}
                resizeMode="cover"
              />
              <Text style={styles.dartsLegParagraph}>{decade.paragraphs[0]}</Text>
              <View style={styles.dartsLegShareRow}>
                <DartsLegIconButton
                  label="↗"
                  onPress={() =>
                    dartsLegShareContent({
                      title: `Darts Timeline — ${decade.year}`,
                      subtitle: decade.year,
                      paragraphs: decade.paragraphs,
                    })
                  }
                />
              </View>
            </View>
          </View>

          <View style={styles.dartsLegYearPickerDock}>
            <DartsLegTimelineYearPicker
              years={years}
              selectedYear={selectedYear}
              onSelect={setSelectedYear}
            />
          </View>
        </View>
      </ScrollView>
    </DartsLegMainGradientLayout>
  );
}

const styles = StyleSheet.create({
  dartsLegBody: {
    flex: 1,
    paddingHorizontal: dartsLegMetrics.listPadding,
    paddingTop: 14,
    paddingBottom: 4,
  },
  dartsLegYearPickerDock: {
    width: '100%',
    paddingBottom: 4,
  },
  dartsLegCardScroll: {
    flex: 1,
  },
  dartsLegCardScrollContent: {
    flexGrow: 1,
  },
  dartsLegCard: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: dartsLegColors.card,
    borderWidth: 1.5,
    borderColor: dartsLegColors.cardMuted,
    borderRadius: dartsLegMetrics.cardRadius,
    padding: 15.5,
    minHeight: 420,
  },
  dartsLegYear: {
    color: dartsLegColors.gold,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 36,
    marginBottom: 12,
  },
  dartsLegImage: {
    width: '100%',
    height: 304,
    borderRadius: dartsLegMetrics.imageRadius,
    backgroundColor: dartsLegColors.cardMuted,
    marginBottom: 14,
  },
  dartsLegParagraph: {
    color: dartsLegColors.text,
    fontSize: 14,
    lineHeight: 23.8,
    marginTop: 14,
    marginBottom: 8,
  },
  dartsLegShareRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 'auto',
    paddingTop: 8,
  },
});
