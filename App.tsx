import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

const colors = {
  maroon: "#5c0d14",
  darkMaroon: "#470a10",
  cream: "#efe08f",
  text: "#f6ecc0",
  outline: "#8a2a33",
};

/**
 * React Native's `lineHeight` is in PIXELS, not a multiplier.
 * (lineHeight: 1.08 means 1.08px, which is why the headlines overlapped.)
 * This helper builds a matching fontSize + lineHeight pair.
 */
const type = (fontSize: number, ratio = 1.15) => ({
  fontSize,
  lineHeight: Math.round(fontSize * ratio),
});

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Slide = { group: number; title: string; file: string; image: ImageSourcePropType };

const photos: Slide[] = [
  { group: -1, title: "Educational Tour Day", file: "BUS.jpg", image: require("./journeyImg/BUS.jpg") },

  { group: 0, title: "ACTIVESYSTEMS Software Inc.", file: "activesystems.jpg", image: require("./journeyImg/activesystems.jpg") },
  { group: 0, title: "ACTIVESYSTEMS Software Inc.", file: "activesystems1.jpg", image: require("./journeyImg/activesystems1.jpg") },
  { group: 0, title: "ACTIVESYSTEMS Software Inc.", file: "activesystems2.jpg", image: require("./journeyImg/activesystems2.jpg") },

  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoft.jpg", image: require("./journeyImg/jairosoft.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoftview.jpg", image: require("./journeyImg/jairosoftview.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoft-tesda.jpg", image: require("./journeyImg/jairosoft-tesda.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoft-traininglab.jpg", image: require("./journeyImg/jairosoft-traininglab.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoftcomplab.jpg", image: require("./journeyImg/jairosoftcomplab.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jariosoft-crimptools.jpg", image: require("./journeyImg/jariosoft-crimptools.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoftrooftop.jpg", image: require("./journeyImg/jairosoftrooftop.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jairosoftrooftop1.jpg", image: require("./journeyImg/jairosoftrooftop1.jpg") },
  { group: 1, title: "JAIROSOFT Inc.", file: "jariosoftrooftop2.jpg", image: require("./journeyImg/jariosoftrooftop2.jpg") },

  { group: 2, title: "911 Auxiliary Services", file: "911auxservice.jpg", image: require("./journeyImg/911auxservice.jpg") },
  { group: 2, title: "911 Auxiliary Services", file: "911auxservice1.jpg", image: require("./journeyImg/911auxservice1.jpg") },
  { group: 2, title: "911 Auxiliary Services", file: "911demo.jpg", image: require("./journeyImg/911demo.jpg") },
  { group: 2, title: "911 Auxiliary Services", file: "911demo1.jpg", image: require("./journeyImg/911demo1.jpg") },

  { group: 3, title: "Public Safety & Security Office (PSSO)", file: "psso.jpg", image: require("./journeyImg/psso.jpg") },
  { group: 3, title: "Public Safety & Security Office (PSSO)", file: "pssoentrance.jpg", image: require("./journeyImg/pssoentrance.jpg") },
  { group: 3, title: "Public Safety & Security Office (PSSO)", file: "pssoconference.jpg", image: require("./journeyImg/pssoconference.jpg") },
  { group: 3, title: "Public Safety & Security Office (PSSO)", file: "pssoconference1.jpg", image: require("./journeyImg/pssoconference1.jpg") },
  { group: 3, title: "Public Safety & Security Office (PSSO)", file: "911-cctv.jpg", image: require("./journeyImg/911-cctv.jpg") },
];

const sections = ["about", "journal", "photos", "certs", "contact"] as const;
type Section = (typeof sections)[number];

const sectionLabels: Record<Section, string> = {
  about: "About",
  journal: "Journal",
  photos: "Photos",
  certs: "Certificate",
  contact: "Contact",
};

const journal = [
  {
    number: "01",
    title: "ACTIVESYSTEMS Software Inc.",
    location: "LandCo, Bajada, Davao City",
    group: 0,
    notebook: require("./journeyImg/activesystems-notes.png"),
    body: "This is exactly the kind of workplace I want to be part of someday. They taught us how a project should be done and not to be intimidated by AI. They also stressed how important sustainability is when building a project, especially for anyone who wants to become a full stack developer in the future.",
  },
  {
    number: "02",
    title: "JAIROSOFT Inc.",
    location: "Buhangin, Davao City",
    group: 1,
    notebook: require("./journeyImg/jairosoft-notes.png"),
    body: "Be responsible when using AI. AI moves fast, so as IT students we must keep up and not fall behind. The lesson: make AI your companion, not something you rely on completely.",
  },
  {
    number: "03",
    title: "911 Central / 911 Auxiliary Services",
    location: "Davao Central Communications, Daang Patnubay, Phase 2 SIR, New Matina",
    group: 2,
    notebook: require("./journeyImg/911-notes.png"),
    body: "Now called 911 Auxiliary Services, this is a fire department that also handles emergency response. They recently launched a new fire truck for major fire emergencies. Reflection: technology and readiness save lives, and every second matters.",
  },
  {
    number: "04",
    title: "Public Safety & Security Office (PSSO)",
    location: "Daang Patnubay, Phase 2 SIR, New Matina, Davao City",
    group: 3,
    notebook: require("./journeyImg/psso-notes.png"),
    body: "Their CCTVs run on fiber optic cable, which carries high-resolution video over long distances without signal loss or electrical interference. As Dabawenyos, we can be assured that crimes are recorded anywhere in Davao City. The system also offers high-quality resolution and has power generators for outages.",
  },
];

const aboutCards = [
  { number: "01", title: "Who I Am", body: "An IT student who learns best by seeing how real teams build and protect technology." },
  { number: "02", title: "My Journey", body: "On November 24, 2026, our ADV103 Educational Tour took us to four organizations across Davao City." },
  { number: "03", title: "My Approach", body: "Use AI as a companion, build sustainably, and never stop learning." },
];

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

export default function App() {
  const { width } = useWindowDimensions();
  const compact = width <= 720;

  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const sectionY = useRef<Record<string, number>>({});

  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [notebook, setNotebook] = useState<{ title: string; image: ImageSourcePropType } | null>(null);

  const slide = photos[current];

  // Responsive headline sizes (fontSize + matching pixel lineHeight)
  const heroTitleType = type(Math.max(40, Math.min(width * 0.09, 110)), 1.05);
  const headingType = type(compact ? 40 : 64, 1.1);

  /* ---------- effects ---------- */

  useEffect(() => setImageFailed(false), [current]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setCurrent((v) => (v + 1) % photos.length), 4000);
    return () => clearInterval(timer);
  }, [playing, current]);

  /* ---------- handlers ---------- */

  const navTo = (id: string) =>
    scrollRef.current?.scrollTo({ y: sectionY.current[id] ?? 0, animated: true });

  const setSlide = (index: number) => {
    setCurrent((index + photos.length) % photos.length);
    setPlaying(true);
  };

  const jumpToGroup = (group: number) => {
    const first = photos.findIndex((p) => p.group === group);
    if (first >= 0) setSlide(first);
    navTo("photos");
  };

  const trackSection = (id: string) => (e: { nativeEvent: { layout: { y: number } } }) => {
    sectionY.current[id] = e.nativeEvent.layout.y;
  };

  const open = (url: string) => {
    if (Platform.OS === "web" && url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      void Linking.openURL(url);
    }
  };

  const onSwipeEnd = (pageX: number) => {
    if (touchStartX !== null) {
      const delta = pageX - touchStartX;
      if (Math.abs(delta) > 40) setSlide(current + (delta < 0 ? 1 : -1));
    }
    setTouchStartX(null);
  };

  /* ---------- render ---------- */

  return (
    <View style={styles.page}>
      <ScrollView ref={scrollRef} stickyHeaderIndices={[0]}>
        {/* NAV (full-width wrapper so the bar spans the whole screen) */}
        <View style={styles.navWrap}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.nav}
          >
            <Text style={styles.brand}>✦ PORTFOLIO</Text>
            {sections.map((id) => (
              <Pressable key={id} onPress={() => navTo(id)}>
                <Text style={styles.navLink}>{sectionLabels[id]}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* HERO */}
        <View style={[styles.hero, compact && styles.heroCompact]}>
          <Image
            source={require("./journeyImg/photo.png")}
            style={[styles.heroImage, compact && styles.heroImageCompact]}
            resizeMode="contain"
          />
          <View style={[styles.heroCopy, compact && styles.heroCopyCompact]}>
            <Text style={[styles.eyebrow, compact && styles.centerAlign]}>
              IT student · ADV103 Educational Tour · Davao City
            </Text>
            <Text style={[styles.heroTitle, heroTitleType, compact && styles.centerAlign]}>
              ZARAKHIEL{"\n"}B. BAKER
            </Text>
          </View>
        </View>

        {/* ABOUT */}
        <View onLayout={trackSection("about")} style={[styles.section, styles.creamSection]}>
          <Text style={[styles.heading, headingType, styles.headingDark]}>About Me</Text>
          <View style={[styles.cardGrid, compact && styles.cardGridCompact]}>
            {aboutCards.map((card) => (
              <InfoCard key={card.number} {...card} />
            ))}
          </View>
        </View>

        {/* JOURNAL */}
        <View onLayout={trackSection("journal")} style={styles.section}>
          <Text style={[styles.heading, headingType]}>Built Through{"\n"}Experience</Text>
          <View style={styles.timeline}>
            {journal.map((entry) => (
              <JournalEntry
                key={entry.number}
                {...entry}
                compact={compact}
                onPhotos={jumpToGroup}
                onNotebook={() => setNotebook({ title: entry.title, image: entry.notebook })}
              />
            ))}
          </View>
        </View>

        {/* PHOTOS */}
        <View onLayout={trackSection("photos")} style={[styles.section, styles.creamSection]}>
          <Text style={[styles.heading, headingType, styles.headingDark]}>Tour Photos</Text>
          <View style={styles.slideshow}>
            <View
              style={styles.slide}
              onTouchStart={(e) => setTouchStartX(e.nativeEvent.pageX)}
              onTouchEnd={(e) => onSwipeEnd(e.nativeEvent.pageX)}
            >
              {!imageFailed ? (
                <Image
                  key={slide.file}
                  source={slide.image}
                  style={styles.slideImage}
                  resizeMode="cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <Text style={styles.fallback}>Photo not found{"\n"}{slide.file}</Text>
              )}
            </View>

            <Text style={styles.caption}>
              {current + 1} / {photos.length} — {slide.title}
            </Text>

            <View style={styles.controls}>
              <ActionButton label="← Prev" onPress={() => setSlide(current - 1)} />
              <ActionButton label={playing ? "Pause" : "Play"} onPress={() => setPlaying(!playing)} />
              <ActionButton label="Next →" onPress={() => setSlide(current + 1)} />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbnails}
            >
              {photos.map((photo, index) => (
                <Pressable
                  key={photo.file}
                  accessibilityLabel={`Show photo ${index + 1}`}
                  onPress={() => setSlide(index)}
                  style={[styles.thumbnail, index === current && styles.thumbnailActive]}
                >
                  <Image source={photo.image} style={styles.thumbnailImage} resizeMode="cover" />
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* CERTIFICATE */}
        <View onLayout={trackSection("certs")} style={styles.section}>
          <Text style={[styles.heading, headingType]}>Certificate</Text>
          <View style={styles.certificate}>
            <Image
              source={require("./journeyImg/certificate.png")}
              style={styles.certificateImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* CONTACT */}
        <View onLayout={trackSection("contact")} style={[styles.section, styles.contactSection]}>
          <View style={styles.contactPanel}>
            <Text style={[styles.heading, headingType, styles.contactHeading]}>
              Let’s Bring{"\n"}Ideas to Life
            </Text>
            <Text style={styles.centerText}>Thank you for visiting my portfolio.</Text>

            <View style={styles.contactLinks}>
              <Pressable onPress={() => open("mailto:zarakhiel.baker@hcdc.edu.ph")} style={styles.contactLink}>
                <Text style={styles.contactIcon}>✉</Text>
                <Text style={styles.bodyText}>zarakhiel.baker@hcdc.edu.ph</Text>
              </Pressable>
              <Pressable onPress={() => open("tel:+639102128604")} style={styles.contactLink}>
                <Text style={styles.contactIcon}>☎</Text>
                <Text style={styles.bodyText}>0910 212 8604</Text>
              </Pressable>
              <Pressable onPress={() => open("https://www.facebook.com/p4raday")} style={styles.facebook}>
                <Text style={styles.facebookText}>f</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          © 2026 Zarakhiel B. Baker · ADV103 Educational Tour Portfolio · Davao City
        </Text>
      </ScrollView>

      {/* NOTEBOOK PHOTO VIEWER */}
      <Modal visible={notebook !== null} transparent animationType="fade" onRequestClose={() => setNotebook(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setNotebook(null)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{notebook?.title}</Text>
            {notebook && <Image source={notebook.image} style={styles.modalImage} resizeMode="contain" />}
            <ActionButton label="Close" onPress={() => setNotebook(null)} light />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

function InfoCard({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <View style={styles.infoCard}>
      <Text style={styles.cardNumber}>{number}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={[styles.bodyText, styles.bodyTextDark]}>{body}</Text>
    </View>
  );
}

function JournalEntry({
  number,
  title,
  location,
  group,
  body,
  compact,
  onPhotos,
  onNotebook,
}: {
  number: string;
  title: string;
  location: string;
  group: number;
  body: string;
  compact: boolean;
  onPhotos: (group: number) => void;
  onNotebook: () => void;
}) {
  return (
    <View style={[styles.entry, compact && styles.entryCompact]}>
      <Text style={[styles.entryNumber, compact && styles.entryNumberCompact]}>{number}</Text>
      <View style={styles.entryContent}>
        <Text style={[styles.entryTitle, compact && styles.entryTitleCompact]}>{title}</Text>
        <Text style={styles.location}>{location}</Text>
        <Text style={styles.bodyText}>{body}</Text>
        <View style={styles.entryButtons}>
          <ActionButton label="View photos" onPress={() => onPhotos(group)} light />
          <ActionButton label="View Actual Photo Notes" onPress={onNotebook} light />
        </View>
      </View>
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  light = false,
}: {
  label: string;
  onPress: () => void;
  light?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, light && styles.buttonLight, pressed && styles.pressed]}
    >
      <Text style={[styles.buttonText, light && styles.buttonTextDark]}>{label}</Text>
    </Pressable>
  );
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.maroon },

  /* nav */
  navWrap: { width: "100%", backgroundColor: colors.darkMaroon },
  nav: {
    minWidth: "100%",
    minHeight: 54,
    paddingHorizontal: "5%",
    paddingVertical: 12,
    alignItems: "center",
    gap: 18,
  },
  brand: { color: colors.cream, ...type(22), fontWeight: "800", marginRight: 16 },
  navLink: { color: colors.text, ...type(13, 1.4), fontWeight: "600", letterSpacing: 1 },

  /* hero */
  hero: {
    minHeight: 480,
    paddingHorizontal: "5%",
    paddingTop: 40,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 20,
  },
  heroCompact: { minHeight: 0, paddingBottom: 0, flexDirection: "column-reverse", alignItems: "center" },
  heroImage: {
    width: "48%",
    maxWidth: 420,
    height: 550,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  heroImageCompact: { width: "90%", height: 300 },
  heroCopy: { flex: 1, paddingBottom: 40, alignItems: "flex-end" },
  heroCopyCompact: { alignItems: "center", paddingBottom: 0, paddingTop: 40 },
  eyebrow: {
    color: colors.text,
    ...type(13, 1.5),
    letterSpacing: 1,
    textTransform: "uppercase",
    textAlign: "right",
    marginBottom: 18,
  },
  heroTitle: { color: colors.cream, fontWeight: "900", letterSpacing: 1.5, textAlign: "right" },
  centerAlign: { textAlign: "center" },

  /* sections + headings (fontSize/lineHeight are applied inline via type()) */
  section: { paddingHorizontal: "5%", paddingVertical: 70 },
  creamSection: { backgroundColor: colors.cream },
  heading: { color: colors.text, fontWeight: "900", marginBottom: 34 },
  headingDark: { color: colors.maroon },
  bodyText: { color: colors.text, ...type(16, 1.55) },
  bodyTextDark: { color: colors.maroon },

  /* about */
  cardGrid: { flexDirection: "row", flexWrap: "wrap", gap: 22 },
  cardGridCompact: { flexDirection: "column" },
  infoCard: {
    flexGrow: 1,
    flexBasis: 250,
    borderWidth: 2,
    borderColor: colors.maroon,
    padding: 22,
    borderRadius: 10,
  },
  cardNumber: { color: colors.maroon, fontWeight: "700", letterSpacing: 2 },
  cardTitle: { color: colors.maroon, ...type(30, 1.2), fontWeight: "800", marginTop: 8, marginBottom: 6 },

  /* journal */
  timeline: { gap: 18 },
  entry: { flexDirection: "row", gap: 18, backgroundColor: colors.darkMaroon, borderRadius: 10, padding: 24 },
  entryCompact: { flexDirection: "column", gap: 6, padding: 18 },
  entryNumber: {
    color: colors.outline,
    ...type(64, 1.1),
    fontWeight: "800",
    minWidth: 72,
  },
  entryNumberCompact: { ...type(44, 1.1), minWidth: 0 },
  entryContent: { flex: 1 },
  entryTitle: { color: colors.cream, ...type(31, 1.2), fontWeight: "800", marginBottom: 7 },
  entryTitleCompact: { ...type(24, 1.2) },
  entryButtons: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  location: { color: colors.cream, ...type(13, 1.4), fontWeight: "700", marginBottom: 10 },

  /* notebook photo viewer */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalCard: {
    width: "100%",
    maxWidth: 760,
    maxHeight: "92%",
    backgroundColor: colors.darkMaroon,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.outline,
    padding: 18,
    alignItems: "center",
  },
  modalTitle: { color: colors.cream, ...type(20, 1.3), fontWeight: "800", textAlign: "center", marginBottom: 12 },
  modalImage: { width: "100%", height: 460, marginBottom: 6 },

  /* buttons */
  button: {
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingVertical: 10,
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: colors.maroon,
  },
  buttonLight: { alignSelf: "flex-start", backgroundColor: colors.cream },
  buttonText: { color: colors.cream, fontSize: 14, fontWeight: "700" },
  buttonTextDark: { color: colors.maroon },
  pressed: { opacity: 0.75 },

  /* slideshow */
  slideshow: { width: "100%", maxWidth: 820, alignSelf: "center" },
  slide: {
    width: "100%",
    aspectRatio: 1.6,
    overflow: "hidden",
    borderRadius: 12,
    backgroundColor: colors.darkMaroon,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: colors.outline,
    justifyContent: "center",
    alignItems: "center",
  },
  slideImage: { width: "100%", height: "100%", position: "absolute" },
  fallback: { color: colors.text, textAlign: "center", fontWeight: "600", padding: 20, ...type(16, 1.5) },
  caption: { textAlign: "center", color: colors.maroon, fontWeight: "700", marginTop: 12 },
  controls: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 12, marginTop: 14 },
  thumbnails: { gap: 8, justifyContent: "center", paddingVertical: 18 },
  thumbnail: { width: 64, height: 48, borderRadius: 6, overflow: "hidden", borderWidth: 2, borderColor: "transparent" },
  thumbnailActive: { borderColor: colors.maroon },
  thumbnailImage: { width: "100%", height: "100%" },

  /* certificate */
  certificate: {
    width: "100%",
    maxWidth: 760,
    aspectRatio: 4 / 3,
    alignSelf: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.cream,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: colors.darkMaroon,
  },

  certificateImage: { backgroundSize: "cover", width: "100%", height: "100%" },

  /* contact */
  contactSection: { paddingBottom: 0 },
  contactPanel: {
    marginBottom: 40,
    borderWidth: 2,
    borderColor: colors.cream,
    borderRadius: 10,
    paddingVertical: 50,
    paddingHorizontal: "5%",
    alignItems: "center",
  },
  contactHeading: { textAlign: "center", marginBottom: 16 },
  centerText: { color: colors.text, textAlign: "center", ...type(16, 1.5) },
  contactLinks: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 24,
    marginTop: 24,
  },
  contactLink: { flexDirection: "row", alignItems: "center", gap: 10 },
  contactIcon: { color: colors.text, ...type(22, 1.2) },
  facebook: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.cream,
    justifyContent: "center",
    alignItems: "center",
  },
  facebookText: { color: colors.maroon, fontWeight: "900", ...type(28, 1.1) },

  /* footer */
  footer: {
    color: colors.text,
    opacity: 0.8,
    ...type(13, 1.5),
    textAlign: "center",
    paddingHorizontal: "5%",
    paddingTop: 20,
    paddingBottom: 40,
  },
});