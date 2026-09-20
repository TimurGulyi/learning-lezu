import { useEffect, useRef, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { playWord } from '../audio';
import { gloss, LANGUAGES, StringKey, useLanguage, useT } from '../i18n';
import { Session, shouldRateFromSwipe } from '../session';
import { Rating, Word } from '../types';
import { androidTop, cardShadow, Theme, useTheme } from '../theme';

interface Props {
  session: Session;
  autoPlay: boolean;
  onRate: (word: Word, rating: Rating) => void;
  onComplete: () => void;
  onClose: () => void;
}

type Dir = 'en-hy' | 'hy-en';

interface Item {
  word: Word;
  dir: Dir;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const RATINGS: {
  rating: Rating;
  labelKey: StringKey;
  tone: 'red' | 'orange' | 'green' | 'blue';
}[] = [
  { rating: 'again', labelKey: 'study.again', tone: 'red' },
  { rating: 'hard', labelKey: 'study.hard', tone: 'orange' },
  { rating: 'good', labelKey: 'study.good', tone: 'green' },
  { rating: 'easy', labelKey: 'study.easy', tone: 'blue' },
];

const EXIT_MS = 220;
const FLIP_MS = 350;
const FLICK_VELOCITY = 800;

function SpeakButton({ word }: { word: Word }) {
  const tr = useT();
  const t = useTheme();
  return (
    <Pressable
      onPress={() => playWord(word)}
      hitSlop={12}
      style={({ pressed }) => [styles.speak, pressed && styles.speakPressed]}
      accessibilityLabel={tr('study.playPronunciation')}
    >
      <Ionicons name="volume-high" size={24} color={t.accent} />
    </Pressable>
  );
}

// Subtle pill naming the language on the card's front side — the deck mixes
// hy-en (Armenian shown, answer is the meaning) and en-hy (meaning shown,
// answer is the Armenian) cards, and without this a flipped-direction card
// reads as broken rather than intentional.
function DirectionPill({ item, theme }: { item: Item; theme: Theme }) {
  const tr = useT();
  const lang = useLanguage();
  const isArmenian = item.dir === 'hy-en';
  const uiLang = LANGUAGES.find((l) => l.code === lang);
  const flag = isArmenian ? '🇦🇲' : uiLang?.flag ?? '';
  const label = isArmenian ? tr('study.sideArmenian') : uiLang?.nativeName ?? '';
  return (
    <View style={[styles.directionPill, { backgroundColor: theme.accentSoft }]}>
      <Text style={[styles.directionPillText, { color: theme.accent }]}>
        {flag} {label}
      </Text>
    </View>
  );
}

// Front face content: prompt side of the card (also used for the peeking next card).
// DirectionPill and the hint are absolutely positioned against the full-size
// face container, so they stay outside the flip Pressable as plain siblings.
// SpeakButton is also a sibling of that Pressable (not nested inside it) so
// iOS VoiceOver keeps it as its own actionable element instead of merging it
// into the flip Pressable's single accessibility node.
function CardFront({
  item,
  theme,
  hint,
  onFlip,
}: {
  item: Item;
  theme: Theme;
  hint: boolean;
  onFlip?: () => void;
}) {
  const tr = useT();
  const lang = useLanguage();
  const isHyFirst = item.dir !== 'en-hy';
  return (
    <>
      <DirectionPill item={item} theme={theme} />
      <Pressable
        onPress={onFlip}
        accessibilityRole="button"
        accessibilityLabel={tr('study.tapToFlip')}
      >
        {isHyFirst ? (
          <>
            <Text style={[styles.promptHy, { color: theme.text }]}>
              {item.word.hy}
            </Text>
            <Text style={[styles.translit, { color: theme.textSecondary }]}>
              {item.word.translit}
            </Text>
          </>
        ) : (
          <Text style={[styles.promptEn, { color: theme.text }]}>
            {gloss(item.word, lang)}
          </Text>
        )}
      </Pressable>
      {isHyFirst && <SpeakButton word={item.word} />}
      {/* Duplicate flip control; hidden from VoiceOver so the card reads as one button. */}
      {hint && (
        <Pressable
          onPress={onFlip}
          style={styles.hintWrap}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Text style={[styles.hint, { color: theme.textSecondary }]}>
            {tr('study.tapToFlip')}
          </Text>
        </Pressable>
      )}
    </>
  );
}

export function StudyScreen({
  session,
  autoPlay,
  onRate,
  onComplete,
  onClose,
}: Props) {
  const theme = useTheme();
  const tr = useT();
  const lang = useLanguage();
  const { width: screenW } = useWindowDimensions();
  const threshold = screenW * 0.3;

  const [queue, setQueue] = useState<Item[]>(() =>
    shuffle([...session.newWords, ...session.reviews]).map((word) => ({
      word,
      dir: Math.random() < 0.5 ? 'en-hy' : 'hy-en',
    }))
  );
  const [done, setDone] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  // Latest committed queue, readable from stale closures (the swipe-exit
  // completion callback captures a previous render's scope).
  const queueRef = useRef(queue);
  // True while a rating for the current top card is in flight; makes rate()
  // a no-op until the queue update from the previous rating has committed.
  const ratingRef = useRef(false);
  // True once the current card has auto-played on reveal; stops the automatic
  // play from repeating when the user flips back and forth. Manual speaker taps
  // are unaffected. Reset per card (keyed effect) and on rate().
  const autoPlayedRef = useRef(false);

  const total = done + queue.length;
  const item = queue[0];
  const next = queue[1];
  const cardKey = item ? `${item.word.id}:${item.dir}` : '';

  // Shared values (UI thread).
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const flip = useSharedValue(0); // 0 = front, 1 = back
  const progress = useSharedValue(0); // done / total for the bar
  // The pan handlers run on the UI thread, so they must not rely on a React
  // state closure to decide whether this card has been answered.
  const revealedValue = useSharedValue(false);
  // Blocks a second pan while the first swipe is animating off-screen. The JS
  // rating ref below still protects button taps after the UI-thread handoff.
  const swipeRatingInFlight = useSharedValue(false);

  const resetCardValues = () => {
    tx.value = 0;
    ty.value = 0;
    flip.value = 0;
  };

  // Reset per-card animation state when the top card changes. Armenian-front
  // ('hy-en') cards auto-play here, the moment the Armenian appears; together
  // with the reveal-time play for 'en-hy' cards below, the rule is simply
  // "you hear a word whenever its Armenian side first becomes visible".
  useEffect(() => {
    resetCardValues();
    setRevealed(false);
    revealedValue.value = false;
    swipeRatingInFlight.value = false;
    autoPlayedRef.current = false;
    if (autoPlay && item && item.dir === 'hy-en') {
      autoPlayedRef.current = true;
      playWord(item.word);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardKey]);

  // The queue changes exactly once per rating — including a single-card
  // 'again', where cardKey stays the same but the array identity changes —
  // so this is the one safe place to sync the ref and re-arm rating. Running
  // after commit means a double-tap in the same frame still sees the guard.
  useEffect(() => {
    queueRef.current = queue;
    ratingRef.current = false;
  }, [queue]);

  useEffect(() => {
    progress.value = withTiming(total > 0 ? done / total : 1, {
      duration: 300,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, total]);

  const rate = (rating: Rating) => {
    // Read through refs, never the closure: the swipe-exit completion
    // callback may hold a stale render's queue.
    const current = queueRef.current[0];
    if (!current || ratingRef.current || !revealed) {
      swipeRatingInFlight.value = false;
      return;
    }
    ratingRef.current = true;
    revealedValue.value = false;
    swipeRatingInFlight.value = true;
    onRate(current.word, rating);
    // Explicit reset too: covers the single-card 'again' case where cardKey
    // does not change and the keyed effect would not fire. Writing tx/ty also
    // cancels an in-flight swipe-exit animation, so its completion callback
    // fires with completed=false and does not call rate again.
    resetCardValues();
    setRevealed(false);
    autoPlayedRef.current = false;
    if (rating === 'again') {
      setQueue((q) => [...q.slice(1), q[0]]);
    } else {
      const wasLast = queueRef.current.length === 1;
      setQueue((q) => q.slice(1));
      setDone((d) => d + 1);
      if (wasLast) {
        setFinished(true);
        onComplete();
      }
    }
  };

  const toggleFlip = () => {
    const nextRevealed = !revealed;
    revealedValue.value = nextRevealed;
    flip.value = withTiming(nextRevealed ? 1 : 0, {
      duration: FLIP_MS,
      reduceMotion: ReduceMotion.System,
    });
    // Auto-play on reveal (front → back only), once per card. Only for
    // 'en-hy' cards: the Armenian is what gets revealed. 'hy-en' cards
    // already played when they appeared (see the keyed effect above).
    if (
      !revealed &&
      autoPlay &&
      item.dir === 'en-hy' &&
      !autoPlayedRef.current
    ) {
      autoPlayedRef.current = true;
      playWord(item.word);
    }
    setRevealed(nextRevealed);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onChange((e) => {
      // A pre-answer swipe is deliberately inert: it should neither rate nor
      // make the card look as if it has been dragged away.
      if (!revealedValue.value || swipeRatingInFlight.value) return;
      tx.value = e.translationX;
      ty.value = e.translationY * 0.3;
    })
    .onEnd((e) => {
      if (swipeRatingInFlight.value) return;
      const flick = Math.abs(e.velocityX) > FLICK_VELOCITY;
      if (shouldRateFromSwipe(revealedValue.value, tx.value, e.velocityX, threshold, FLICK_VELOCITY)) {
        const dir = flick ? (e.velocityX > 0 ? 1 : -1) : tx.value > 0 ? 1 : -1;
        swipeRatingInFlight.value = true;
        ty.value = withTiming(ty.value + e.velocityY * 0.08, {
          duration: EXIT_MS,
          reduceMotion: ReduceMotion.System,
        });
        tx.value = withTiming(
          dir * screenW * 1.25,
          { duration: EXIT_MS, reduceMotion: ReduceMotion.System },
          (completed) => {
            if (completed) runOnJS(rate)(dir === 1 ? 'good' : 'again');
            else swipeRatingInFlight.value = false;
          }
        );
      } else {
        tx.value = withSpring(0, { damping: 18, stiffness: 180 });
        ty.value = withSpring(0, { damping: 18, stiffness: 180 });
      }
    });

  const topCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: tx.value },
      { translateY: ty.value },
      { rotateZ: `${tx.value / 18}deg` },
    ],
  }));

  const nextCardStyle = useAnimatedStyle(() => {
    const p = interpolate(
      Math.abs(tx.value),
      [0, screenW * 0.75],
      [0, 1],
      Extrapolation.CLAMP
    );
    return {
      opacity: interpolate(p, [0, 1], [0.7, 1]),
      transform: [
        { translateY: interpolate(p, [0, 1], [14, 0]) },
        { scale: interpolate(p, [0, 1], [0.94, 1]) },
      ],
    };
  });

  const frontFaceStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flip.value, [0, 1], [0, 180])}deg` },
    ],
  }));

  const backFaceStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flip.value, [0, 1], [180, 360])}deg` },
    ],
  }));

  // No swipe-to-rate hint while the card is still face-down — the drag is a
  // no-op then (see shouldRateFromSwipe), so showing "Know ✓"/"Repeat ↻" would
  // promise a rating that won't happen.
  const knowStyle = useAnimatedStyle(() => ({
    opacity: revealedValue.value
      ? interpolate(tx.value, [0, threshold], [0, 1], Extrapolation.CLAMP)
      : 0,
  }));

  const repeatStyle = useAnimatedStyle(() => ({
    opacity: revealedValue.value
      ? interpolate(tx.value, [-threshold, 0], [1, 0], Extrapolation.CLAMP)
      : 0,
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  if (finished || !item) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
        <View style={styles.completeWrap}>
          <Ionicons name="sparkles" size={56} color={theme.accent} />
          <Text style={[styles.completeTitle, { color: theme.text }]}>
            {tr('study.sessionComplete')}
          </Text>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.doneBtn,
              { backgroundColor: theme.accent },
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.doneText, { color: theme.onAccent }]}>
              {tr('study.done')}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const cardBg = { backgroundColor: theme.surface, shadowColor: theme.shadow };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <View style={styles.header}>
        <Pressable
          onPress={onClose}
          hitSlop={12}
          style={styles.close}
          accessibilityRole="button"
          accessibilityLabel={tr('study.close')}
        >
          <Text style={[styles.closeText, { color: theme.textSecondary }]}>
            ✕
          </Text>
        </Pressable>
        <Text style={[styles.progressText, { color: theme.textSecondary }]}>
          {tr('study.counter', { i: done + 1, total })}
        </Text>
        <View style={styles.close} />
      </View>
      <View style={[styles.progressTrack, { backgroundColor: theme.hairline }]}>
        <Animated.View
          style={[
            styles.progressFill,
            { backgroundColor: theme.accent },
            progressStyle,
          ]}
        />
      </View>

      <View style={styles.body}>
        <View style={styles.stack}>
          {next && (
            <Animated.View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={[styles.card, cardBg, cardShadow, nextCardStyle]}
            >
              <View style={styles.faceInner}>
                <CardFront item={next} theme={theme} hint={false} />
              </View>
            </Animated.View>
          )}

          <GestureDetector gesture={pan}>
            <Animated.View
              style={[styles.card, cardBg, cardShadow, topCardStyle]}
            >
              <Animated.View
                pointerEvents={revealed ? 'none' : 'auto'}
                accessibilityElementsHidden={revealed}
                importantForAccessibility={revealed ? 'no-hide-descendants' : 'auto'}
                style={[
                  styles.face,
                  { backgroundColor: theme.surface },
                  frontFaceStyle,
                ]}
              >
                <View style={styles.faceInner}>
                  <CardFront item={item} theme={theme} hint onFlip={toggleFlip} />
                </View>
              </Animated.View>

              <Animated.View
                pointerEvents={revealed ? 'auto' : 'none'}
                accessibilityElementsHidden={!revealed}
                importantForAccessibility={!revealed ? 'no-hide-descendants' : 'auto'}
                style={[
                  styles.face,
                  { backgroundColor: theme.surface },
                  backFaceStyle,
                ]}
              >
                <View style={styles.faceInner}>
                  <Pressable
                    onPress={toggleFlip}
                    style={styles.faceInnerTop}
                    accessibilityRole="button"
                    accessibilityLabel={tr('study.tapToFlip')}
                  >
                    <Text style={[styles.backHy, { color: theme.text }]}>
                      {item.word.hy}
                    </Text>
                    <Text
                      style={[styles.translit, { color: theme.textSecondary }]}
                    >
                      {item.word.translit}
                    </Text>
                  </Pressable>
                  {/* Sibling, not a descendant, of the flip Pressables above/below:
                      nesting this inside them would make iOS VoiceOver merge it
                      into their single accessibility element, losing its own
                      "Play pronunciation" action. */}
                  <SpeakButton word={item.word} />
                  <Pressable
                    onPress={toggleFlip}
                    style={styles.faceInnerBottom}
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                  >
                    <View
                      style={[styles.divider, { backgroundColor: theme.hairline }]}
                    />
                    <Text style={[styles.backEn, { color: theme.text }]}>
                      {gloss(item.word, lang)}
                    </Text>
                  </Pressable>
                </View>
              </Animated.View>

              <Animated.View
                pointerEvents="none"
                style={[
                  styles.verdict,
                  styles.verdictLeft,
                  { backgroundColor: theme.green + '22' },
                  knowStyle,
                ]}
              >
                <Text style={[styles.verdictText, { color: theme.green }]}>
                  {tr('study.know')}
                </Text>
              </Animated.View>
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.verdict,
                  styles.verdictRight,
                  { backgroundColor: theme.red + '22' },
                  repeatStyle,
                ]}
              >
                <Text style={[styles.verdictText, { color: theme.red }]}>
                  {tr('study.repeat')}
                </Text>
              </Animated.View>
            </Animated.View>
          </GestureDetector>
        </View>

        <View style={styles.ratings}>
          {RATINGS.map((r) => {
            const color = theme[r.tone];
            return (
              <Pressable
                key={r.rating}
                disabled={!revealed}
                onPress={() => rate(r.rating)}
                accessibilityRole="button"
                accessibilityState={{ disabled: !revealed }}
                style={({ pressed }) => [
                  styles.ratingBtn,
                  { backgroundColor: color + '1A' },
                  !revealed && styles.ratingBtnDisabled,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.ratingText, { color }]}>
                  {tr(r.labelKey)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  close: { width: 32 },
  closeText: { fontSize: 20 },
  progressText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    marginHorizontal: 20,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: { height: 3, borderRadius: 2 },
  body: { flex: 1, padding: 24, justifyContent: 'center' },
  // maxHeight only engages on tall canvases (iPad): the stack otherwise fills
  // the body as before on phones, where its natural height stays under the cap.
  stack: { flex: 1, maxWidth: 480, maxHeight: 700, width: '100%', alignSelf: 'center' },
  card: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
  },
  face: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
  },
  faceInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  faceInnerTop: { alignItems: 'center' },
  faceInnerBottom: { alignItems: 'center' },
  promptEn: { fontSize: 36, fontWeight: '700', textAlign: 'center' },
  promptHy: { fontSize: 38, fontWeight: '700', textAlign: 'center' },
  translit: { fontSize: 17, marginTop: 10, textAlign: 'center' },
  backHy: { fontSize: 34, fontWeight: '700', textAlign: 'center' },
  backEn: { fontSize: 20, textAlign: 'center' },
  divider: {
    alignSelf: 'stretch',
    height: StyleSheet.hairlineWidth,
    marginVertical: 20,
  },
  hintWrap: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hint: { fontSize: 13 },
  directionPill: {
    position: 'absolute',
    top: 16,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  directionPillText: { fontSize: 12, fontWeight: '600' },
  verdict: {
    position: 'absolute',
    top: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  verdictLeft: { left: 20, transform: [{ rotateZ: '-8deg' }] },
  verdictRight: { right: 20, transform: [{ rotateZ: '8deg' }] },
  verdictText: { fontSize: 15, fontWeight: '800' },
  ratings: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 20,
    height: 46,
  },
  ratingBtn: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingText: { fontSize: 15, fontWeight: '700' },
  ratingBtnDisabled: { opacity: 0.35 },
  speak: { marginTop: 14, padding: 4 },
  speakPressed: { opacity: 0.55, transform: [{ scale: 0.86 }] },
  pressed: { opacity: 0.7 },
  completeWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  completeTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 32,
  },
  doneBtn: {
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
  },
  doneText: { fontSize: 17, fontWeight: '700' },
});
