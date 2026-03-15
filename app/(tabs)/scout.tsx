import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import type { MapPressEvent } from 'react-native-maps';
import { HabitatScoreCard } from '../../components/scout/HabitatScoreCard';
import { SpeciesScoreRow } from '../../components/scout/SpeciesScoreRow';
import { SPECIES_CONFIGS } from '../../constants/species';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';
import { fetchTerrainData } from '../../services/terrain-analysis';
import { scoreAllSpecies } from '../../services/terrain-analysis';
import type { Species } from '../../types/hunting';
import type { HabitatScore, TerrainPoint } from '../../types/terrain';

// Montana center
const MONTANA_REGION = {
  latitude: 46.87,
  longitude: -110.36,
  latitudeDelta: 8,
  longitudeDelta: 10,
};

const ANALYZE_SPECIES: Species[] = [
  'elk',
  'mule-deer',
  'whitetail-deer',
  'antelope',
  'moose',
  'bear',
];

type AnalysisState = 'idle' | 'loading' | 'done' | 'error';

export default function ScoutScreen() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [selectedPoint, setSelectedPoint] = useState<{ lat: number; lng: number } | null>(null);
  const [terrain, setTerrain] = useState<TerrainPoint | null>(null);
  const [scores, setScores] = useState<HabitatScore[]>([]);
  const [selectedSpecies, setSelectedSpecies] = useState<Species>('elk');
  const [error, setError] = useState<string | null>(null);
  const mapRef = useRef<MapView>(null);

  const handleMapPress = async (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setSelectedPoint({ lat: latitude, lng: longitude });
    setAnalysisState('loading');
    setError(null);

    try {
      const terrainData = await fetchTerrainData(latitude, longitude);
      const habitatScores = scoreAllSpecies(terrainData, ANALYZE_SPECIES);
      setTerrain(terrainData);
      setScores(habitatScores);
      setSelectedSpecies(habitatScores[0]?.species ?? 'elk');
      setAnalysisState('done');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to analyze terrain';
      setError(msg);
      setAnalysisState('error');
    }
  };

  const reset = () => {
    setAnalysisState('idle');
    setSelectedPoint(null);
    setTerrain(null);
    setScores([]);
    setError(null);
  };

  const activeScore = scores.find((s) => s.species === selectedSpecies) ?? scores[0];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Unit Scout</Text>
          <Text style={styles.headerSub}>Tap the map to analyze terrain</Text>
        </View>
        {analysisState !== 'idle' && (
          <TouchableOpacity style={styles.resetBtn} onPress={reset} activeOpacity={0.7}>
            <Text style={styles.resetLabel}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={MONTANA_REGION}
          onPress={handleMapPress}
          mapType="terrain"
          showsUserLocation
          showsCompass
          showsScale
        >
          {selectedPoint && (
            <Marker
              coordinate={{ latitude: selectedPoint.lat, longitude: selectedPoint.lng }}
              pinColor={Colors.amber}
            />
          )}
        </MapView>

        {/* Floating species selector overlay */}
        {analysisState === 'idle' && (
          <View style={styles.mapHint}>
            <Text style={styles.mapHintText}>📍 Tap anywhere in Montana to analyze habitat</Text>
          </View>
        )}

        {analysisState === 'loading' && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={Colors.amber} />
            <Text style={styles.loadingText}>Querying USGS terrain data…</Text>
          </View>
        )}
      </View>

      {/* Results panel */}
      {analysisState === 'done' && activeScore && (
        <ScrollView
          style={styles.resultsPanel}
          contentContainerStyle={styles.resultsPanelContent}
          showsVerticalScrollIndicator={false}
        >
          <SpeciesScoreRow
            scores={scores}
            selected={selectedSpecies}
            onSelect={(s) => setSelectedSpecies(s as Species)}
          />
          <HabitatScoreCard score={activeScore} />
        </ScrollView>
      )}

      {analysisState === 'error' && (
        <View style={styles.errorPanel}>
          <Text style={styles.errorEmoji}>⚠️</Text>
          <Text style={styles.errorText}>Terrain Analysis Failed</Text>
          <Text style={styles.errorDetail}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={reset} activeOpacity={0.7}>
            <Text style={styles.retryLabel}>Try Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extraBold,
    color: Colors.text,
    letterSpacing: -1,
  },
  headerSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  resetBtn: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resetLabel: {
    fontSize: FontSize.sm,
    color: Colors.amber,
    fontWeight: FontWeight.semiBold,
  },
  mapContainer: {
    height: 280,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  mapHint: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.overlay,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  mapHintText: {
    color: Colors.text,
    fontSize: FontSize.sm,
    textAlign: 'center',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  loadingText: {
    color: Colors.amber,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
  },
  resultsPanel: {
    flex: 1,
    marginTop: Spacing.md,
    marginHorizontal: Spacing.lg,
  },
  resultsPanelContent: {
    gap: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  errorPanel: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
  },
  errorEmoji: {
    fontSize: 40,
  },
  errorText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.error,
    textAlign: 'center',
  },
  errorDetail: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  retryBtn: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    marginTop: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  retryLabel: {
    color: Colors.amber,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.md,
  },
});
