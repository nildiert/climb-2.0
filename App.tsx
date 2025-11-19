import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import FileIcon from './components/FileIcon';
import PdfIcon from './components/PdfIcon';
import UploadImg from './components/UploadImg';
import AppButton from './components/ui/AppButton';
import { useResponsive } from './hooks/useResponsive';

const stats = [
  { label: 'Procesos automatizados', value: '120+' },
  { label: 'Equipos felices', value: '48' },
  { label: 'Horas ahorradas / mes', value: '340' },
];

const features = [
  {
    title: 'Reportes inteligentes',
    description:
      'Genera reportes PDF que resumen métricas y puntos de acción claros para tu equipo.',
  },
  {
    title: 'Integración simple',
    description: 'Arrastra archivos CSV o conecta tu data warehouse en cuestión de minutos.',
  },
  {
    title: 'Alertas en tiempo real',
    description: 'Identifica oportunidades o riesgos gracias a las notificaciones inteligentes.',
  },
];

export default function App() {
  const { isLarge } = useResponsive();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, isLarge ? styles.heroLarge : styles.heroStack]}>
          <View style={styles.heroCopy}>
            <Text style={styles.tag}>Climb 2.0</Text>
            <Text style={styles.title}>Convierte tus datos en decisiones.</Text>
            <Text style={styles.subtitle}>
              Una plataforma pensada para equipos que necesitan reportes claros y accionables
              sin pelearse con hojas de cálculo.
            </Text>
            <View style={[styles.actions, isLarge && styles.actionsRow]}>
              <AppButton
                label="Probar demo"
                onPress={() => {}}
                style={[styles.primaryAction, isLarge && styles.primaryActionRow]}
              />
              <AppButton
                label="Hablar con ventas"
                variant="secondary"
                onPress={() => {}}
                style={[styles.secondaryAction, isLarge && styles.secondaryActionRow]}
              />
            </View>
            <View style={styles.statsRow}>
              {stats.map((stat) => (
                <View key={stat.label} style={styles.statBox}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>
          <View
            style={[styles.heroGraphic, isLarge && styles.heroGraphicLarge, !isLarge && styles.heroGraphicSpacing]}
          >
            <UploadImg />
            <View style={styles.heroBadges}>
              <FileIcon label="CSV" />
              <PdfIcon label="PDF" />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>¿Qué obtienes al usar Climb?</Text>
          <View style={[styles.featuresGrid, isLarge && styles.featuresGridLarge]}>
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                style={[
                  styles.featureCard,
                  !isLarge && index < features.length - 1 && styles.featureCardSpacing,
                  isLarge && styles.featureCardLarge,
                ]}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  style?: StyleProp<ViewStyle>;
}

function FeatureCard({ title, description, style }: FeatureCardProps) {
  return (
    <View style={style}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 48,
  },
  hero: {
    backgroundColor: '#0f172a',
    borderRadius: 32,
    padding: 24,
  },
  heroLarge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroStack: {
    marginBottom: 24,
  },
  heroCopy: {
    flex: 1,
  },
  heroGraphic: {
    flex: 1,
    backgroundColor: '#022c22',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'center',
  },
  heroGraphicLarge: {
    maxWidth: 420,
  },
  heroGraphicSpacing: {
    marginTop: 24,
  },
  heroBadges: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tag: {
    color: '#a5f3fc',
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 8,
  },
  subtitle: {
    color: '#cbd5f5',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'column',
  },
  actionsRow: {
    flexDirection: 'row',
  },
  primaryAction: {
    marginBottom: 12,
  },
  primaryActionRow: {
    marginBottom: 0,
    marginRight: 12,
  },
  secondaryAction: {
    marginLeft: 0,
  },
  secondaryActionRow: {
    marginLeft: 0,
    marginBottom: 0,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  statBox: {
    backgroundColor: '#082f49',
    padding: 16,
    borderRadius: 16,
    minWidth: 100,
    flexGrow: 1,
    marginRight: 12,
    marginBottom: 12,
  },
  statValue: {
    color: '#e0f2fe',
    fontSize: 24,
    fontWeight: '700',
  },
  statLabel: {
    color: '#bae6fd',
    marginTop: 6,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 32,
    padding: 24,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  featuresGrid: {
    flexDirection: 'column',
    marginTop: 20,
  },
  featuresGridLarge: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  featureCard: {
    backgroundColor: '#f0fdfa',
    borderRadius: 24,
    padding: 20,
    flex: 1,
  },
  featureCardSpacing: {
    marginBottom: 16,
  },
  featureCardLarge: {
    marginRight: 16,
    marginBottom: 16,
    flexBasis: '30%',
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  featureDescription: {
    color: '#0f172a',
    opacity: 0.8,
    lineHeight: 20,
  },
});
