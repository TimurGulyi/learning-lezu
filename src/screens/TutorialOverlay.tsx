import { useEffect, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { plural, StringKey, useLanguage, useT } from '../i18n';
import { androidTop, cardShadow, useTheme } from '../theme';

interface Props {
  // Called when the tour is finished or skipped; persists tutorialSeen=true.
  onDone: () => void;
}

type Hero = 'welcome' | 'today' | 'flip' | 'swipe' | 'streak' | 'finish';

const STEPS: { titleKey: StringKey; bodyKey: StringKey; hero: Hero }[] = [
  { titleKey: 'tutorial.step1Title', bodyKey: 'tutorial.step1Body', hero: 'welcome' },
  { titleKey: 'tutorial.step2Title', bodyKey: 'tutorial.step2Body', hero: 'today' },
  { titleKey: 'tutorial.step3Title', bodyKey: 'tutorial.step3Body', hero: 'flip' },
  { titleKey: 'tutorial.step4Title', bodyKey: 'tutorial.step4Body', hero: 'swipe' },
  { titleKey: 'tutorial.step5Title', bodyKey: 'tutorial.step5Body', hero: 'streak' },
  { titleKey: 'tutorial.step6Title', bodyKey: 'tutorial.step6Body', hero: 'finish' },
];

// Step 1: app icon in a soft-shadow circle with a small flag badge, bobbing
// gently to feel alive without demonstrating anything specific.
function WelcomeHero() {
  const t = useTheme();
  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1400, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false,
      undefined,
      ReduceMotion.System
    );
  }, [float]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(float.value, [0, 1], [0, -8]) }],
  }));

  return (
    <View style={styles.welcomeWrap}>
      <Animated.View
        style={[
          styles.iconCircle,
          cardShadow,
          { backgroundColor: t.surface, shadowColor: t.shadow },
          iconStyle,
        ]}
      >
        <Image source={require('../../assets/icon.png')} style={styles.iconImg} />
      </Animated.View>
      <View style={[styles.flagBadge, { backgroundColor: t.accent, borderColor: t.accentSoft }]}>
        <Text style={styles.flagBadgeText}>🇦🇲</Text>
      </View>
    </View>
  );
}

// Step 2: a static preview of the real Home TODAY card, using real copy
// (via plural()) with illustrative numbers.
function TodayDemo() {
  const t = useTheme();
  const tr = useT();
  const lang = useLanguage();
  const n = 6;
  const m = 3;

  return (
    <View
      style={[
        styles.todayCard,
        cardShadow,
        { backgroundColor: t.surface, shadowColor: t.shadow },
      ]}
    >
      <Text style={[styles.todayLabel, { color: t.textSecondary }]}>
        {tr('home.todayLabel')}
      </Text>
      <Text style={[styles.todayTitle, { color: t.text }]}>
        {tr('home.todaySummary', {
          n,
          m,
          newWord: plural(lang, n, {
            one: tr('home.newWordOne'),
            few: tr('home.newWordFew'),
            many: tr('home.newWordMany'),
          }),
          reviewWord: plural(lang, m, {
            one: tr('home.reviewOne'),
            few: tr('home.reviewFew'),
            many: tr('home.reviewMany'),
          }),
        })}
      </Text>
      <View style={[styles.todayBtn, { backgroundColor: t.accent }]}>
        <Text style={[styles.todayBtnText, { color: t.onAccent }]}>
          {tr('home.startStudying')}
        </Text>
      </View>
    </View>
  );
}

// Step 3: a two-sided card that flips on a loop (front: Armenian + translit +
// speaker, back: meaning) so the mechanic is seen, not described.
function FlipDemo() {
  const t = useTheme();
  const tr = useT();
  const flip = useSharedValue(0);

  useEffect(() => {
    flip.value = withRepeat(
      withSequence(
        withDelay(1100, withTiming(180, { duration: 600, easing: Easing.inOut(Easing.quad) })),
        withDelay(1300, withTiming(0, { duration: 600, easing: Easing.inOut(Easing.quad) }))
      ),
      -1,
      false,
      undefined,
      ReduceMotion.System
    );
  }, [flip]);

  const frontStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1000 }, { rotateY: `${flip.value}deg` }],
  }));
  const backStyle = useAnimatedStyle(() => ({
    transform: [{ perspective: 1000 }, { rotateY: `${flip.value + 180}deg` }],
  }));

  return (
    <View style={styles.demoWrap}>
      <Animated.View
        style={[
          styles.demoCard,
          styles.demoFace,
          cardShadow,
          { backgroundColor: t.surface, shadowColor: t.shadow },
          frontStyle,
        ]}
      >
        <Text style={[styles.flipHy, { color: t.text }]}>Բարև</Text>
        <Text style={[styles.flipTranslit, { color: t.textSecondary }]}>Barev</Text>
        <Ionicons name="volume-high" size={18} color={t.accent} style={styles.flipSpeaker} />
      </Animated.View>
      <Animated.View
        style={[
          styles.demoCard,
          styles.demoFace,
          cardShadow,
          { backgroundColor: t.surface, shadowColor: t.shadow },
          backStyle,
        ]}
      >
        <Text style={[styles.flipGloss, { color: t.text }]}>{tr('tutorial.mockGloss')}</Text>
      </Animated.View>
    </View>
  );
}

// Step 4: a card nudging left/right on a loop with Know/Repeat verdict
// stamps fading in, plus the four rating buttons underneath (static).
function SwipeDemo() {
  const t = useTheme();
  const tr = useT();
  const tx = useSharedValue(0);

  useEffect(() => {
    tx.value = withRepeat(
      withSequence(
        withDelay(700, withTiming(64, { duration: 500, easing: Easing.out(Easing.quad) })),
        withDelay(500, withTiming(0, { duration: 400 })),
        withDelay(300, withTiming(-64, { duration: 500, easing: Easing.out(Easing.quad) })),
        withDelay(500, withTiming(0, { duration: 400 }))
      ),
      -1,
      false,
      undefined,
      ReduceMotion.System
    );
  }, [tx]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { rotateZ: `${tx.value / 14}deg` }],
  }));
  const knowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(tx.value, [0, 40], [0, 1], Extrapolation.CLAMP),
  }));
  const repeatStyle = useAnimatedStyle(() => ({
    opacity: interpolate(tx.value, [-40, 0], [1, 0], Extrapolation.CLAMP),
  }));

  return (
    <View style={styles.demoWrap}>
      <Animated.View
        style={[
          styles.demoCard,
          cardShadow,
          { backgroundColor: t.surface, shadowColor: t.shadow },
          cardStyle,
        ]}
      >
        <Text style={[styles.flipHy, { color: t.text }]}>Ջուր</Text>
        <Text style={[styles.flipTranslit, { color: t.textSecondary }]}>jur</Text>
        <Animated.View
          style={[
            styles.swipeBadge,
            styles.swipeBadgeLeft,
            { backgroundColor: t.green + '22' },
            knowStyle,
          ]}
        >
          <Text style={[styles.swipeBadgeText, { color: t.green }]}>{tr('study.know')}</Text>
        </Animated.View>
        <Animated.View
          style={[
            styles.swipeBadge,
            styles.swipeBadgeRight,
            { backgroundColor: t.red + '22' },
            repeatStyle,
          ]}
        >
          <Text style={[styles.swipeBadgeText, { color: t.red }]}>{tr('study.repeat')}</Text>
        </Animated.View>
      </Animated.View>
      <View style={styles.ratingsRow}>
        {(
          [
            ['study.again', t.red],
            ['study.hard', t.orange],
            ['study.good', t.green],
            ['study.easy', t.blue],
          ] as [StringKey, string][]
        ).map(([key, color]) => (
          <View key={key} style={[styles.ratingPill, { backgroundColor: color + '1A' }]}>
            <Text style={[styles.ratingPillText, { color }]}>{tr(key)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// Step 5: streak flame + illustrative count, plus the reminder bell.
function StreakDemo() {
  const t = useTheme();
  const tr = useT();

  return (
    <View style={styles.streakWrap}>
      <View style={[styles.streakCircle, { backgroundColor: t.orange + '22' }]}>
        <Ionicons name="flame" size={40} color={t.orange} />
      </View>
      <Text style={[styles.streakText, { color: t.text }]}>{tr('home.streak', { n: 7 })}</Text>
      <View style={styles.bellRow}>
        <View style={[styles.bellCircle, { backgroundColor: t.surface }]}>
          <Ionicons name="notifications" size={16} color={t.accent} />
        </View>
        <Text style={[styles.bellText, { color: t.textSecondary }]}>
          {tr('settings.dailyReminder')}
        </Text>
      </View>
    </View>
  );
}

// Step 6: a pulsing speaker ring — pronunciation is one tap away.
function FinishHero() {
  const t = useTheme();
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 0 })
      ),
      -1,
      false,
      undefined,
      ReduceMotion.System
    );
  }, [pulse]);

  const ringStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.35, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [1, 1.7]) }],
  }));

  return (
    <View style={styles.finishWrap}>
      <Animated.View style={[styles.pulseRing, { backgroundColor: t.accent }, ringStyle]} />
      <View style={[styles.speakerCircle, { backgroundColor: t.surface }, cardShadow, { shadowColor: t.shadow }]}>
        <Ionicons name="volume-high" size={40} color={t.accent} />
      </View>
    </View>
  );
}

function Hero({ hero }: { hero: Hero }) {
  switch (hero) {
    case 'welcome':
      return <WelcomeHero />;
    case 'today':
      return <TodayDemo />;
    case 'flip':
      return <FlipDemo />;
    case 'swipe':
      return <SwipeDemo />;
    case 'streak':
      return <StreakDemo />;
    case 'finish':
      return <FinishHero />;
  }
}

// Full-screen first-run tour rendered over Home: one guided step at a time,
// with animated cross-fade transitions and a dot progress indicator. Both
// finishing and skipping call onDone.
export function TutorialOverlay({ onDone }: Props) {
  const t = useTheme();
  const tr = useT();
  const [step, setStep] = useState(0);

  const last = step === STEPS.length - 1;
  const s = STEPS[step];

  const anim = useSharedValue(0);
  useEffect(() => {
    anim.value = 0;
    anim.value = withTiming(1, {
      duration: 320,
      easing: Easing.out(Easing.cubic),
      reduceMotion: ReduceMotion.System,
    });
  }, [step, anim]);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: anim.value,
    transform: [{ translateY: interpolate(anim.value, [0, 1], [16, 0]) }],
  }));

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: t.bg }]}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.topRow}>
          {!last ? (
            <Pressable
              onPress={onDone}
              hitSlop={10}
              style={styles.skipBtn}
              accessibilityRole="button"
            >
              <Text style={[styles.skipText, { color: t.textSecondary }]}>
                {tr('tutorial.skip')}
              </Text>
            </Pressable>
          ) : (
            <View style={styles.skipBtn} />
          )}
        </View>

        <View style={styles.body}>
          <Animated.View style={[styles.content, contentStyle]}>
            <View style={[styles.heroFrame, cardShadow, { backgroundColor: t.accentSoft, shadowColor: t.shadow }]}>
              <Hero hero={s.hero} />
            </View>
            <Text style={[styles.title, { color: t.text }]}>{tr(s.titleKey)}</Text>
            <Text style={[styles.bodyText, { color: t.textSecondary }]}>{tr(s.bodyKey)}</Text>
            {last && (
              <View style={[styles.finishBadge, { backgroundColor: t.green + '1F' }]}>
                <Text style={[styles.finishBadgeText, { color: t.green }]}>
                  <Ionicons name="sparkles" size={14} color={t.green} />{' '}
                  {tr('tutorial.finishBadge')}
                </Text>
              </View>
            )}
          </Animated.View>
        </View>

        <View style={styles.footer}>
          <View
            style={styles.dotsRow}
            accessibilityLabel={tr('tutorial.stepCounter', { i: step + 1, total: STEPS.length })}
          >
            {STEPS.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  { backgroundColor: t.hairline },
                  i === step && [styles.dotActive, { backgroundColor: t.accent }],
                ]}
              />
            ))}
          </View>
          <View style={styles.buttonsRow}>
            {step > 0 ? (
              <Pressable
                onPress={() => setStep((x) => x - 1)}
                hitSlop={8}
                style={styles.backBtn}
                accessibilityRole="button"
              >
                <Text style={[styles.backBtnText, { color: t.textSecondary }]}>
                  {tr('tutorial.back')}
                </Text>
              </Pressable>
            ) : (
              <View style={styles.backBtn} />
            )}
            <Pressable
              onPress={() => (last ? onDone() : setStep((x) => x + 1))}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.nextBtn,
                { backgroundColor: t.accent },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.nextBtnText, { color: t.onAccent }]}>
                {last ? tr('tutorial.startLearning') : tr('tutorial.next')}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const DEMO_CARD_W = 210;
const DEMO_CARD_H = 132;

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    height: 44,
  },
  skipBtn: { paddingVertical: 8, paddingHorizontal: 4, minWidth: 48, alignItems: 'flex-end' },
  skipText: { fontSize: 15, fontWeight: '600' },
  body: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  content: { alignItems: 'center' },
  heroFrame: {
    width: '100%',
    height: 232,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    overflow: 'hidden',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 12,
  },
  finishBadge: {
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 18,
  },
  finishBadgeText: { fontSize: 15, fontWeight: '700' },
  footer: { paddingHorizontal: 28, paddingBottom: 12 },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 22,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotActive: { width: 22 },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: { minWidth: 64, paddingVertical: 14 },
  backBtnText: { fontSize: 16, fontWeight: '600' },
  nextBtn: {
    flex: 1,
    marginLeft: 16,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextBtnText: { fontSize: 17, fontWeight: '700' },
  pressed: { opacity: 0.85 },

  // Welcome hero
  welcomeWrap: { alignItems: 'center', justifyContent: 'center' },
  iconCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  iconImg: { width: 104, height: 104, borderRadius: 52 },
  flagBadge: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagBadgeText: { fontSize: 16 },

  // Today demo
  todayCard: { width: '84%', borderRadius: 20, padding: 18 },
  todayLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  todayTitle: { fontSize: 17, fontWeight: '700', marginTop: 8 },
  todayBtn: { borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 14 },
  todayBtnText: { fontSize: 14, fontWeight: '700' },

  // Flip / swipe demo card
  demoWrap: { alignItems: 'center', justifyContent: 'center' },
  demoCard: {
    width: DEMO_CARD_W,
    height: DEMO_CARD_H,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoFace: { position: 'absolute', backfaceVisibility: 'hidden' },
  flipHy: { fontSize: 26, fontWeight: '700' },
  flipTranslit: { fontSize: 14, marginTop: 4 },
  flipSpeaker: { marginTop: 8 },
  flipGloss: { fontSize: 20, fontWeight: '600' },
  swipeBadge: {
    position: 'absolute',
    top: 12,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  swipeBadgeLeft: { left: 12, transform: [{ rotateZ: '-8deg' }] },
  swipeBadgeRight: { right: 12, transform: [{ rotateZ: '8deg' }] },
  swipeBadgeText: { fontSize: 12, fontWeight: '800' },
  ratingsRow: { flexDirection: 'row', gap: 6, marginTop: 16 },
  ratingPill: { borderRadius: 8, paddingVertical: 6, paddingHorizontal: 10 },
  ratingPillText: { fontSize: 11, fontWeight: '700' },

  // Streak demo
  streakWrap: { alignItems: 'center', justifyContent: 'center' },
  streakCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakText: { fontSize: 17, fontWeight: '700', marginTop: 10 },
  bellRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, gap: 10 },
  bellCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellText: { fontSize: 14, fontWeight: '600' },

  // Finish hero
  finishWrap: { alignItems: 'center', justifyContent: 'center' },
  pulseRing: { position: 'absolute', width: 88, height: 88, borderRadius: 44 },
  speakerCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
