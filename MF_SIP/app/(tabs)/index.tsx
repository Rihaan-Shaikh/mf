/**
 * ═══════════════════════════════════════════════════════════════════════════
 * FINLEARN - HOME SCREEN
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * The main entry point for FinLearn app.
 * Shows available learning modules and user progress.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Link, router } from 'expo-router';
import {
  DesignColors,
  DesignSpacing,
  DesignTextStyles,
  DesignRadius,
  WBLButton,
  WBLCard,
  WBLProgressBar,
  WBLBadge,
} from '@/components/design-system';
import { useDesignTheme } from '@/hooks/use-design-theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ═══════════════════════════════════════════════════════════════════════════
// MODULE DATA
// ═══════════════════════════════════════════════════════════════════════════

interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  lessons: number;
  completedLessons: number;
  isNew?: boolean;
  isLocked?: boolean;
  route: string;
}

const MODULES: Module[] = [
  {
    id: 'wealth-builder',
    title: 'Wealth Builder Lab',
    description: 'Learn how SIP & Mutual Funds help your money grow patiently over time.',
    icon: '🌱',
    progress: 0,
    lessons: 8,
    completedLessons: 0,
    isNew: true,
    route: '/explore',
  },
  {
    id: 'budgeting-basics',
    title: 'Budgeting Basics',
    description: 'Master the art of managing your money and tracking expenses.',
    icon: '💰',
    progress: 100,
    lessons: 5,
    completedLessons: 5,
    route: '/module-entry',
  },
  {
    id: 'credit-score',
    title: 'Credit Score 101',
    description: 'Understand how credit works and how to build a good score.',
    icon: '📊',
    progress: 60,
    lessons: 6,
    completedLessons: 4,
    route: '/module-entry',
  },
  {
    id: 'emergency-fund',
    title: 'Emergency Fund',
    description: 'Learn why and how to build your financial safety net.',
    icon: '🛡️',
    progress: 0,
    lessons: 4,
    completedLessons: 0,
    isLocked: true,
    route: '/module-entry',
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// MODULE CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

interface ModuleCardProps {
  module: Module;
  onPress: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onPress }) => {
  const { colors, isDark } = useDesignTheme();
  const styles = createStyles(colors, isDark);
  const isCompleted = module.progress === 100;
  const isLocked = module.isLocked;

  return (
    <TouchableOpacity
      style={[styles.moduleCard, isLocked && styles.moduleCardLocked]}
      onPress={onPress}
      disabled={isLocked}
      activeOpacity={0.8}
    >
      {/* Icon Section */}
      <View style={styles.moduleIconContainer}>
        <Text style={styles.moduleIcon}>{module.icon}</Text>
        {module.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>NEW</Text>
          </View>
        )}
        {isCompleted && (
          <View style={styles.completedBadge}>
            <Text style={styles.completedBadgeText}>✓</Text>
          </View>
        )}
        {isLocked && (
          <View style={styles.lockedOverlay}>
            <Text style={styles.lockedIcon}>🔒</Text>
          </View>
        )}
      </View>

      {/* Content Section */}
      <View style={styles.moduleContent}>
        <Text style={[styles.moduleTitle, isLocked && styles.moduleTitleLocked]}>
          {module.title}
        </Text>
        <Text style={[styles.moduleDescription, isLocked && styles.moduleDescriptionLocked]} numberOfLines={2}>
          {module.description}
        </Text>

        {/* Progress Section */}
        {!isLocked && (
          <View style={styles.progressSection}>
            <WBLProgressBar
              progress={module.progress}
              variant={isCompleted ? 'success' : 'primary'}
              size="small"
              showLabel={false}
            />
            <Text style={styles.lessonsText}>
              {module.completedLessons}/{module.lessons} lessons
            </Text>
          </View>
        )}

        {isLocked && (
          <Text style={styles.lockedText}>Complete previous modules to unlock</Text>
        )}
      </View>

      {/* Arrow */}
      {!isLocked && (
        <View style={styles.moduleArrow}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export default function HomeScreen() {
  const { colors, isDark } = useDesignTheme();
  const styles = createStyles(colors, isDark);
  const handleModulePress = (module: Module) => {
    if (!module.isLocked) {
      router.push(module.route as any);
    }
  };

  // Calculate overall progress
  const totalLessons = MODULES.reduce((sum, m) => sum + m.lessons, 0);
  const completedLessons = MODULES.reduce((sum, m) => sum + m.completedLessons, 0);
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.neutral[50]} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Hello there! 👋</Text>
              <Text style={styles.headerTitle}>FinLearn</Text>
            </View>
            <View style={styles.streakBadge}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={styles.streakText}>5 days</Text>
            </View>
          </View>

          {/* Overall Progress Card */}
          <View style={styles.progressCard}>
            <View style={styles.progressCardHeader}>
              <Text style={styles.progressCardTitle}>Your Learning Journey</Text>
              <Text style={styles.progressCardPercent}>{overallProgress}%</Text>
            </View>
            <WBLProgressBar
              progress={overallProgress}
              variant="primary"
              size="medium"
              showLabel={false}
            />
            <Text style={styles.progressCardSubtext}>
              {completedLessons} of {totalLessons} lessons completed
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push('/module-entry' as any)}
          >
            <Text style={styles.quickActionIcon}>🎯</Text>
            <Text style={styles.quickActionText}>Continue</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push('/simulator' as any)}
          >
            <Text style={styles.quickActionIcon}>🎮</Text>
            <Text style={styles.quickActionText}>Simulator</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => router.push('/insights' as any)}
          >
            <Text style={styles.quickActionIcon}>📊</Text>
            <Text style={styles.quickActionText}>Insights</Text>
          </TouchableOpacity>
        </View>

        {/* Modules Section */}
        <View style={styles.modulesSection}>
          <Text style={styles.sectionTitle}>Learning Modules</Text>
          <Text style={styles.sectionSubtitle}>
            Build your financial knowledge step by step
          </Text>

          <View style={styles.modulesList}>
            {MODULES.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                onPress={() => handleModulePress(module)}
              />
            ))}
          </View>
        </View>

        {/* Daily Tip */}
        <View style={styles.tipSection}>
          <WBLCard variant="accent">
            <View style={styles.tipContent}>
              <Text style={styles.tipEmoji}>💡</Text>
              <View style={styles.tipTextContainer}>
                <Text style={styles.tipTitle}>Daily Tip</Text>
                <Text style={styles.tipText}>
                  Starting early is more important than starting big. Even ₹500/month can grow significantly over 20 years!
                </Text>
              </View>
            </View>
          </WBLCard>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════════════════

const createStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: DesignSpacing.massive,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // HEADER
  // ─────────────────────────────────────────────────────────────────────────
  header: {
    backgroundColor: colors.primary[600],
    paddingHorizontal: DesignSpacing.screenPadding,
    paddingTop: DesignSpacing.xl,
    paddingBottom: DesignSpacing.xxl,
    borderBottomLeftRadius: DesignRadius.card,
    borderBottomRightRadius: DesignRadius.card,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: DesignSpacing.xl,
  },
  greeting: {
    ...DesignTextStyles.bodyMedium,
    color: !isDark ? colors.neutral[900] : 'rgba(255,255,255,0.8)',
    marginBottom: DesignSpacing.xs,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: !isDark ? colors.neutral[900] : '#FFFFFF',
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: !isDark ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)',
    paddingHorizontal: DesignSpacing.md,
    paddingVertical: DesignSpacing.sm,
    borderRadius: DesignRadius.round,
  },
  streakEmoji: {
    fontSize: 16,
    marginRight: DesignSpacing.xs,
  },
  streakText: {
    ...DesignTextStyles.labelSmall,
    color: !isDark ? colors.neutral[900] : '#FFFFFF',
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: !isDark ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.15)',
    borderRadius: DesignRadius.card,
    padding: DesignSpacing.lg,
  },
  progressCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DesignSpacing.md,
  },
  progressCardTitle: {
    ...DesignTextStyles.labelMedium,
    color: !isDark ? colors.neutral[800] : 'rgba(255,255,255,0.9)',
  },
  progressCardPercent: {
    fontSize: 20,
    fontWeight: '700',
    color: !isDark ? colors.neutral[900] : '#FFFFFF',
  },
  progressCardSubtext: {
    ...DesignTextStyles.caption,
    color: !isDark ? colors.neutral[700] : 'rgba(255,255,255,0.7)',
    marginTop: DesignSpacing.sm,
  },

  // ─────────────────────────────────────────────────────────────────────────
  // QUICK ACTIONS
  // ─────────────────────────────────────────────────────────────────────────
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: DesignSpacing.screenPadding,
    marginTop: -DesignSpacing.xl,
    marginBottom: DesignSpacing.xl,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: colors.neutral[0],
    borderRadius: DesignRadius.card,
    paddingVertical: DesignSpacing.lg,
    alignItems: 'center',
    marginHorizontal: DesignSpacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: DesignSpacing.xs,
  },
  quickActionText: {
    ...DesignTextStyles.labelSmall,
    color: colors.neutral[700],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // MODULES
  // ─────────────────────────────────────────────────────────────────────────
  modulesSection: {
    paddingHorizontal: DesignSpacing.screenPadding,
  },
  sectionTitle: {
    ...DesignTextStyles.headlineMedium,
    color: colors.neutral[800],
    marginBottom: DesignSpacing.xs,
  },
  sectionSubtitle: {
    ...DesignTextStyles.bodyMedium,
    color: colors.neutral[500],
    marginBottom: DesignSpacing.lg,
  },
  modulesList: {
    gap: DesignSpacing.md,
  },
  moduleCard: {
    flexDirection: 'row',
    backgroundColor: colors.neutral[0],
    borderRadius: DesignRadius.card,
    padding: DesignSpacing.lg,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  moduleCardLocked: {
    opacity: 0.6,
    backgroundColor: colors.neutral[100],
  },
  moduleIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : colors.primary[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: DesignSpacing.md,
    position: 'relative',
  },
  moduleIcon: {
    fontSize: 28,
  },
  newBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: colors.secondary[500],
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  newBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  completedBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedIcon: {
    fontSize: 20,
  },
  moduleContent: {
    flex: 1,
  },
  moduleTitle: {
    ...DesignTextStyles.titleMedium,
    color: colors.neutral[800],
    marginBottom: 4,
  },
  moduleTitleLocked: {
    color: colors.neutral[500],
  },
  moduleDescription: {
    ...DesignTextStyles.bodySmall,
    color: colors.neutral[600],
    marginBottom: DesignSpacing.sm,
    lineHeight: 20,
  },
  moduleDescriptionLocked: {
    color: colors.neutral[400],
  },
  progressSection: {
    marginTop: DesignSpacing.xs,
  },
  lessonsText: {
    ...DesignTextStyles.caption,
    color: colors.neutral[500],
    marginTop: DesignSpacing.xs,
  },
  lockedText: {
    ...DesignTextStyles.caption,
    color: colors.neutral[400],
    fontStyle: 'italic',
  },
  moduleArrow: {
    justifyContent: 'center',
    paddingLeft: DesignSpacing.md,
  },
  arrowText: {
    fontSize: 20,
    color: colors.neutral[400],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // TIP SECTION
  // ─────────────────────────────────────────────────────────────────────────
  tipSection: {
    paddingHorizontal: DesignSpacing.screenPadding,
    marginTop: DesignSpacing.xxl,
  },
  tipContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tipEmoji: {
    fontSize: 24,
    marginRight: DesignSpacing.md,
  },
  tipTextContainer: {
    flex: 1,
  },
  tipTitle: {
    ...DesignTextStyles.labelMedium,
    color: colors.neutral[700],
    marginBottom: DesignSpacing.xs,
  },
  tipText: {
    ...DesignTextStyles.bodyMedium,
    color: colors.neutral[600],
    lineHeight: 22,
  },
});
