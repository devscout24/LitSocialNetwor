import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { FIGMA_IMAGES, FigmaSvg } from "@/components/figma-assets";
import { GradientWave } from "@/components/lit-brand";

export interface DemoEventItem {
  id: string;
  hostName: string;
  hostUsername: string;
  hostAvatar: ImageSourcePropType;
  timeAgo: string;
  title: string;
  category: string;
  status: "upcoming" | "past";
  dateLabel: string;
  timeLabel: string;
  venue: string;
  city: string;
  goingCount: number;
  capacity: number;
  startingPrice: number;
  isFree: boolean;
  rating: string;
  ratingsCount: number;
  about: string;
  banner: ImageSourcePropType;
  schedule: Array<{ time: string; title: string }>;
  highlights: string[];
  tiers: Array<{ name: string; quantity: number; price: number }>;
}

interface CreateEventFlowProps {
  topPad: number;
  bottomPad: number;
  hostName: string;
  hostUsername: string;
  onClose: () => void;
  onPublish: (event: DemoEventItem) => void;
}

const EVENT_CATEGORIES = [
  "Music",
  "Party",
  "Festival",
  "Food",
  "Art",
  "Tech",
  "Business",
  "Other",
];

const DEFAULT_HIGHLIGHTS = [
  "Live Performances",
  "Food & Drinks",
  "Parking Available",
  "18+ Event",
  "VIP Lounge",
  "Outdoor Patio",
];

const COVER_CHOICES: ImageSourcePropType[] = [
  FIGMA_IMAGES.event_hero,
  FIGMA_IMAGES.post_1,
  FIGMA_IMAGES.post_2,
  FIGMA_IMAGES.gallery_2,
];

const STEP_TITLES = ["Basic Info", "Details", "Tickets", "Publish"];

export function CreateEventFlow({
  topPad,
  bottomPad,
  hostName,
  hostUsername,
  onClose,
  onPublish,
}: CreateEventFlowProps) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  // Step 1: Basic Info (607:12091)
  const [coverIdx, setCoverIdx] = useState<number>(0);
  const [hasCover, setHasCover] = useState(true);
  const [title, setTitle] = useState("Sunset Groove: A Summer Festival");
  const [description, setDescription] = useState(
    "The most anticipated underground electronic music event of the year. Three floors of music, immersive visuals, and the city's best DJs.",
  );
  const [category, setCategory] = useState("Festival");
  const [dateText, setDateText] = useState("Sunday, June 21, 2026");
  const [timeText, setTimeText] = useState("10:00 PM");
  const [venue, setVenue] = useState("Warehouse 23");
  const [city, setCity] = useState("Brooklyn, NY");

  // Step 2: Details — Schedule & Highlights (607:12203)
  const [schedule, setSchedule] = useState<Array<{ time: string; title: string }>>([
    { time: "7:00 PM", title: "Door Open" },
    { time: "7:30 PM", title: "Opening Act" },
    { time: "8:30 PM", title: "Main Perform" },
    { time: "9:30 PM", title: "DJ Session" },
  ]);
  const [newSchedTime, setNewSchedTime] = useState("");
  const [newSchedTitle, setNewSchedTitle] = useState("");
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>([
    "Live Performances",
    "Food & Drinks",
    "Parking Available",
    "18+ Event",
  ]);
  const [customHighlight, setCustomHighlight] = useState("");

  // Step 3: Tickets (607:12352)
  const [isFreeEvent, setIsFreeEvent] = useState(false);
  const [tiers, setTiers] = useState<
    Array<{ name: string; quantity: number; price: number }>
  >([
    { name: "General Admission", quantity: 300, price: 60 },
    { name: "VIP Pass", quantity: 150, price: 120 },
    { name: "VVIP Pass", quantity: 50, price: 200 },
  ]);
  const [newTierName, setNewTierName] = useState("");
  const [newTierQty, setNewTierQty] = useState("100");
  const [newTierPrice, setNewTierPrice] = useState("80");

  const handleBack = () => {
    if (step === 0) {
      onClose();
    } else {
      setStep((step - 1) as 0 | 1 | 2 | 3);
    }
  };

  const toggleHighlight = (item: string) => {
    setSelectedHighlights((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const addScheduleRow = () => {
    if (!newSchedTime.trim() || !newSchedTitle.trim()) return;
    setSchedule((prev) => [
      ...prev,
      { time: newSchedTime.trim(), title: newSchedTitle.trim() },
    ]);
    setNewSchedTime("");
    setNewSchedTitle("");
  };

  const addCustomHighlight = () => {
    const trimmed = customHighlight.trim();
    if (!trimmed) return;
    if (!selectedHighlights.includes(trimmed)) {
      setSelectedHighlights((prev) => [...prev, trimmed]);
    }
    setCustomHighlight("");
  };

  const addTier = () => {
    const trimmed = newTierName.trim();
    if (!trimmed) return;
    const qty = Math.max(1, parseInt(newTierQty, 10) || 100);
    const price = isFreeEvent ? 0 : Math.max(0, parseInt(newTierPrice, 10) || 50);
    setTiers((prev) => [...prev, { name: trimmed, quantity: qty, price }]);
    setNewTierName("");
    setNewTierQty("100");
    setNewTierPrice("80");
  };

  const handlePublishEvent = () => {
    const capacity = tiers.reduce((acc, t) => acc + t.quantity, 0) || 500;
    const startingPrice = isFreeEvent
      ? 0
      : tiers.reduce((min, t) => Math.min(min, t.price), tiers[0]?.price ?? 60);

    const created: DemoEventItem = {
      id: `evt_${Date.now()}`,
      hostName: hostName || "Maya Chen",
      hostUsername: hostUsername.replace(/^@/, "") || "maya_vibes",
      hostAvatar: FIGMA_IMAGES.profile_athik,
      timeAgo: "Just now",
      title: title.trim() || "Untitled LIT Event",
      category,
      status: "upcoming",
      dateLabel: dateText.trim() || "Sunday, June 21, 2026",
      timeLabel: timeText.trim() || "10:00 PM",
      venue: venue.trim() || "Warehouse 23",
      city: city.trim() || "Brooklyn, NY",
      goingCount: 1,
      capacity,
      startingPrice,
      isFree: isFreeEvent,
      rating: "5.0",
      ratingsCount: 1,
      about: description.trim(),
      banner: COVER_CHOICES[coverIdx % COVER_CHOICES.length],
      schedule,
      highlights: selectedHighlights,
      tiers: isFreeEvent
        ? [{ name: "Free RSVP", quantity: capacity, price: 0 }]
        : tiers,
    };

    onPublish(created);
  };

  return (
    <View style={styles.root}>
      <GradientWave height={275} />

      {/* Top Header */}
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={handleBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Create Event</Text>
        <Text style={styles.stepBadge}>
          {step + 1}/4
        </Text>
      </View>

      {/* 4-Step Progress Stepper (607:12091..12459) */}
      <View style={styles.stepperRow}>
        {STEP_TITLES.map((label, idx) => {
          const isActive = idx === step;
          const isCompleted = idx < step;
          return (
            <Pressable
              key={label}
              style={styles.stepItem}
              onPress={() => setStep(idx as 0 | 1 | 2 | 3)}
            >
              <View
                style={[
                  styles.stepBar,
                  (isActive || isCompleted) && styles.stepBarActive,
                ]}
              />
              <Text
                style={[
                  styles.stepLabel,
                  (isActive || isCompleted) && styles.stepLabelActive,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.body,
          { paddingBottom: Math.max(bottomPad + 96, 110) },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── STEP 1: BASIC INFO (607:12091) ── */}
        {step === 0 && (
          <View style={styles.sectionStack}>
            <View style={{ gap: 4 }}>
              <Text style={styles.sectionTitle}>Basic Information</Text>
              <Text style={styles.sectionSub}>
                {`Let's start with the basics about your event.`}
              </Text>
            </View>

            {/* Cover Photo Dropzone */}
            <Pressable
              style={styles.coverBox}
              onPress={() => {
                if (!hasCover) {
                  setHasCover(true);
                } else {
                  setCoverIdx((prev) => (prev + 1) % COVER_CHOICES.length);
                }
              }}
            >
              {hasCover ? (
                <>
                  <Image
                    source={COVER_CHOICES[coverIdx % COVER_CHOICES.length]}
                    style={styles.coverImg}
                    resizeMode="cover"
                  />
                  <View style={styles.coverChangeBadge}>
                    <FigmaSvg name="icon_camera" width={14} height={14} />
                    <Text style={styles.coverChangeText}>Tap to change cover</Text>
                  </View>
                </>
              ) : (
                <View style={{ alignItems: "center", gap: 6 }}>
                  <FigmaSvg name="post_media_upload" />
                  <Text style={styles.coverPlaceholderTitle}>
                    Tap to add cover photo
                  </Text>
                  <Text style={styles.coverPlaceholderSub}>
                    Recommended 1200 × 600 px
                  </Text>
                </View>
              )}
            </Pressable>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Event Title</Text>
              <View style={styles.pillWrap}>
                <TextInput
                  style={styles.pillInput}
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter event title"
                  placeholderTextColor="rgba(255,255,255,0.35)"
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.chipWrap}>
                {EVENT_CATEGORIES.map((cat) => {
                  const selected = category === cat;
                  return (
                    <Pressable
                      key={cat}
                      style={[styles.catChip, selected && styles.catChipActive]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text
                        style={[
                          styles.catChipText,
                          selected && styles.catChipTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.twoColRow}>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Date</Text>
                <View style={styles.pillWrap}>
                  <TextInput
                    style={styles.pillInput}
                    value={dateText}
                    onChangeText={setDateText}
                    placeholder="June 21, 2026"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
              </View>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Start Time</Text>
                <View style={styles.pillWrap}>
                  <TextInput
                    style={styles.pillInput}
                    value={timeText}
                    onChangeText={setTimeText}
                    placeholder="10:00 PM"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
              </View>
            </View>

            <View style={styles.twoColRow}>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>Venue</Text>
                <View style={styles.pillWrap}>
                  <TextInput
                    style={styles.pillInput}
                    value={venue}
                    onChangeText={setVenue}
                    placeholder="Warehouse 23"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
              </View>
              <View style={[styles.fieldGroup, { flex: 1 }]}>
                <Text style={styles.fieldLabel}>City</Text>
                <View style={styles.pillWrap}>
                  <TextInput
                    style={styles.pillInput}
                    value={city}
                    onChangeText={setCity}
                    placeholder="Brooklyn, NY"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Description</Text>
              <View style={styles.textAreaWrap}>
                <TextInput
                  style={styles.textAreaInput}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Tell attendees what to expect..."
                  placeholderTextColor="rgba(255,255,255,0.35)"
                  multiline
                />
              </View>
            </View>
          </View>
        )}

        {/* ── STEP 2: DETAILS — SCHEDULE & HIGHLIGHTS (607:12203) ── */}
        {step === 1 && (
          <View style={styles.sectionStack}>
            <View style={{ gap: 4 }}>
              <Text style={styles.sectionTitle}>
                Event Schedule & Highlights
              </Text>
              <Text style={styles.sectionSub}>
                Add your timeline and key event highlights.
              </Text>
            </View>

            {/* Schedule Items */}
            <View style={styles.glassCard}>
              <Text style={styles.cardSubHeading}>Event Schedule</Text>
              {schedule.map((row, idx) => (
                <View key={`${row.time}_${idx}`} style={styles.scheduleItemRow}>
                  <View style={styles.scheduleTimePill}>
                    <Text style={styles.scheduleTimeText}>{row.time}</Text>
                  </View>
                  <Text style={styles.scheduleTitleText}>{row.title}</Text>
                  <Pressable
                    onPress={() =>
                      setSchedule((prev) => prev.filter((_, i) => i !== idx))
                    }
                    hitSlop={8}
                  >
                    <FigmaSvg name="icon_close" width={14} height={14} />
                  </Pressable>
                </View>
              ))}

              <View style={styles.addRow}>
                <View style={[styles.pillWrap, { width: 96, height: 40 }]}>
                  <TextInput
                    style={styles.pillInput}
                    value={newSchedTime}
                    onChangeText={setNewSchedTime}
                    placeholder="11:00 PM"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
                <View style={[styles.pillWrap, { flex: 1, height: 40 }]}>
                  <TextInput
                    style={styles.pillInput}
                    value={newSchedTitle}
                    onChangeText={setNewSchedTitle}
                    placeholder="Activity (e.g. Closing Set)"
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
                <Pressable style={styles.addSmallBtn} onPress={addScheduleRow}>
                  <FigmaSvg name="icon_plus" width={16} height={16} />
                </Pressable>
              </View>
            </View>

            {/* Highlights */}
            <View style={styles.glassCard}>
              <Text style={styles.cardSubHeading}>Event Highlights</Text>
              <View style={styles.chipWrap}>
                {Array.from(
                  new Set([...DEFAULT_HIGHLIGHTS, ...selectedHighlights]),
                ).map((item) => {
                  const active = selectedHighlights.includes(item);
                  return (
                    <Pressable
                      key={item}
                      style={[styles.catChip, active && styles.catChipActive]}
                      onPress={() => toggleHighlight(item)}
                    >
                      <Text
                        style={[
                          styles.catChipText,
                          active && styles.catChipTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.addRow}>
                <View style={[styles.pillWrap, { flex: 1, height: 40 }]}>
                  <TextInput
                    style={styles.pillInput}
                    value={customHighlight}
                    onChangeText={setCustomHighlight}
                    placeholder="Add custom highlight..."
                    placeholderTextColor="rgba(255,255,255,0.35)"
                  />
                </View>
                <Pressable
                  style={styles.addSmallBtn}
                  onPress={addCustomHighlight}
                >
                  <FigmaSvg name="icon_plus" width={16} height={16} />
                </Pressable>
              </View>
            </View>
          </View>
        )}

        {/* ── STEP 3: TICKETS & RSVP (607:12352) ── */}
        {step === 2 && (
          <View style={styles.sectionStack}>
            <View style={{ gap: 4 }}>
              <Text style={styles.sectionTitle}>Tickets & RSVP</Text>
              <Text style={styles.sectionSub}>
                Configure pricing tiers or set your event as free RSVP.
              </Text>
            </View>

            {/* Free Event Toggle */}
            <Pressable
              style={styles.freeToggleCard}
              onPress={() => setIsFreeEvent((v) => !v)}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.freeToggleTitle}>This is a free event</Text>
                <Text style={styles.sectionSub}>
                  Guests can RSVP without purchasing a paid ticket
                </Text>
              </View>
              <View
                style={[
                  styles.toggleTrack,
                  isFreeEvent ? styles.toggleOn : styles.toggleOff,
                ]}
              >
                <View style={styles.toggleThumb} />
              </View>
            </Pressable>

            {/* Ticket Tiers */}
            {!isFreeEvent && (
              <View style={{ gap: 12 }}>
                {tiers.map((tier, idx) => (
                  <View key={`${tier.name}_${idx}`} style={styles.tierCard}>
                    <View style={{ flex: 1, gap: 4 }}>
                      <Text style={styles.tierName}>{tier.name}</Text>
                      <View style={styles.tierMetaRow}>
                        <Text style={styles.tierMetaText}>
                          Qty: {tier.quantity}
                        </Text>
                        <Text style={styles.tierPriceText}>
                          Price: ${tier.price}/Ticket
                        </Text>
                      </View>
                    </View>
                    {tiers.length > 1 && (
                      <Pressable
                        style={styles.removeTierBtn}
                        onPress={() =>
                          setTiers((prev) => prev.filter((_, i) => i !== idx))
                        }
                      >
                        <FigmaSvg name="icon_close" width={14} height={14} />
                      </Pressable>
                    )}
                  </View>
                ))}

                {/* Add New Ticket Tier */}
                <View style={styles.glassCard}>
                  <Text style={styles.cardSubHeading}>Add Ticket Tier</Text>
                  <View style={styles.pillWrap}>
                    <TextInput
                      style={styles.pillInput}
                      value={newTierName}
                      onChangeText={setNewTierName}
                      placeholder="Tier name (e.g. Early Bird)"
                      placeholderTextColor="rgba(255,255,255,0.35)"
                    />
                  </View>
                  <View style={styles.twoColRow}>
                    <View style={[styles.pillWrap, { flex: 1 }]}>
                      <TextInput
                        style={styles.pillInput}
                        value={newTierQty}
                        onChangeText={setNewTierQty}
                        placeholder="Qty (100)"
                        placeholderTextColor="rgba(255,255,255,0.35)"
                        keyboardType="numeric"
                      />
                    </View>
                    <View style={[styles.pillWrap, { flex: 1 }]}>
                      <TextInput
                        style={styles.pillInput}
                        value={newTierPrice}
                        onChangeText={setNewTierPrice}
                        placeholder="Price ($80)"
                        placeholderTextColor="rgba(255,255,255,0.35)"
                        keyboardType="numeric"
                      />
                    </View>
                  </View>
                  <Pressable style={styles.secondaryBtn} onPress={addTier}>
                    <Text style={styles.secondaryBtnText}>+ Add Tier</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        )}

        {/* ── STEP 4: PUBLISH PREVIEW (607:12459) ── */}
        {step === 3 && (
          <View style={styles.sectionStack}>
            <View style={{ gap: 4 }}>
              <Text style={styles.sectionTitle}>Preview & Publish</Text>
              <Text style={styles.sectionSub}>
                Review your event before making it live on LIT Social.
              </Text>
            </View>

            <View style={styles.previewHeroWrap}>
              <Image
                source={COVER_CHOICES[coverIdx % COVER_CHOICES.length]}
                style={styles.coverImg}
                resizeMode="cover"
              />
              <View style={styles.previewCatBadge}>
                <Text style={styles.previewCatText}>{category}</Text>
              </View>
            </View>

            <Text style={styles.previewTitle}>
              {title.trim() || "Untitled LIT Event"}
            </Text>

            <View style={styles.glassCard}>
              <View style={styles.previewInfoRow}>
                <Text style={styles.previewInfoLabel}>Date & Time</Text>
                <Text style={styles.previewInfoVal}>
                  {dateText} · {timeText}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.previewInfoRow}>
                <Text style={styles.previewInfoLabel}>Venue</Text>
                <Text style={styles.previewInfoVal}>
                  {venue} · {city}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.previewInfoRow}>
                <Text style={styles.previewInfoLabel}>Pricing</Text>
                <Text style={[styles.previewInfoVal, { color: "#ED4113" }]}>
                  {isFreeEvent
                    ? "Free RSVP"
                    : `From $${Math.min(...tiers.map((t) => t.price))} · ${tiers.length} tiers`}
                </Text>
              </View>
            </View>

            <View style={styles.glassCard}>
              <Text style={styles.cardSubHeading}>About</Text>
              <Text style={styles.sectionSub}>{description}</Text>
            </View>

            <View style={styles.glassCard}>
              <Text style={styles.cardSubHeading}>
                Schedule ({schedule.length}) & Highlights (
                {selectedHighlights.length})
              </Text>
              {schedule.map((row, idx) => (
                <Text key={idx} style={styles.sectionSub}>
                  {row.time} — {row.title}
                </Text>
              ))}
              <View style={[styles.chipWrap, { marginTop: 4 }]}>
                {selectedHighlights.map((h) => (
                  <View key={h} style={styles.catChipActive}>
                    <Text style={styles.catChipTextActive}>{h}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Sticky CTA */}
      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(bottomPad + 12, 22) },
        ]}
      >
        {step > 0 && (
          <Pressable
            style={[styles.secondaryBtn, { flex: 0.8 }]}
            onPress={handleBack}
          >
            <Text style={styles.secondaryBtnText}>Back</Text>
          </Pressable>
        )}
        <Pressable
          style={[styles.primaryBtn, { flex: 1.4 }]}
          onPress={() => {
            if (step < 3) {
              setStep((step + 1) as 0 | 1 | 2 | 3);
            } else {
              handlePublishEvent();
            }
          }}
        >
          <Text style={styles.primaryBtnText}>
            {step < 3 ? "Continue" : "Publish Event"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#07070E",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  roundIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 88,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
  },
  stepBadge: {
    color: "#ED4113",
    fontSize: 13,
    fontWeight: "600",
  },
  stepperRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 6,
  },
  stepItem: {
    flex: 1,
    gap: 6,
  },
  stepBar: {
    height: 3,
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  stepBarActive: {
    backgroundColor: "#ED4113",
  },
  stepLabel: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 11,
    textAlign: "center",
  },
  stepLabelActive: {
    color: "#FFFFFF",
    fontWeight: "500",
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionStack: {
    gap: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  sectionSub: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 13,
    lineHeight: 18,
  },
  coverBox: {
    width: "100%",
    height: 175,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  coverImg: {
    width: "100%",
    height: "100%",
  },
  coverChangeBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(7,7,14,0.75)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 88,
  },
  coverChangeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "500",
  },
  coverPlaceholderTitle: {
    color: "#F2F2F8",
    fontSize: 14,
    fontWeight: "500",
  },
  coverPlaceholderSub: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 12,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    paddingHorizontal: 10,
  },
  pillWrap: {
    height: 45,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    borderRadius: 88,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  pillInput: {
    color: "#FFFFFF",
    fontSize: 14,
    padding: 0,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  textAreaWrap: {
    minHeight: 104,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textAreaInput: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
    padding: 0,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  twoColRow: {
    flexDirection: "row",
    gap: 12,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 88,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  catChipActive: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 88,
    backgroundColor: "rgba(237,65,19,0.2)",
    borderWidth: 1,
    borderColor: "#ED4113",
  },
  catChipText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
  },
  catChipTextActive: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  glassCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: 14,
    gap: 12,
  },
  cardSubHeading: {
    color: "#F2F2F8",
    fontSize: 14,
    fontWeight: "600",
  },
  scheduleItemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 4,
  },
  scheduleTimePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 88,
    backgroundColor: "rgba(237,65,19,0.16)",
  },
  scheduleTimeText: {
    color: "#ED4113",
    fontSize: 12,
    fontWeight: "600",
  },
  scheduleTitleText: {
    color: "#FFFFFF",
    fontSize: 14,
    flex: 1,
  },
  addRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addSmallBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ED4113",
    alignItems: "center",
    justifyContent: "center",
  },
  freeToggleCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 14,
  },
  freeToggleTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  toggleTrack: {
    width: 36,
    height: 22,
    borderRadius: 99,
    padding: 4,
    justifyContent: "center",
  },
  toggleOn: {
    backgroundColor: "#ED4113",
    alignItems: "flex-end",
  },
  toggleOff: {
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "flex-start",
  },
  toggleThumb: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
  },
  tierCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 14,
  },
  tierName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  tierMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  tierMetaText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
  },
  tierPriceText: {
    color: "#ED4113",
    fontSize: 13,
    fontWeight: "600",
  },
  removeTierBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  previewHeroWrap: {
    width: "100%",
    height: 195,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
  },
  previewCatBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#ED4113",
    borderRadius: 88,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  previewCatText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  previewTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  previewInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  previewInfoLabel: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 13,
  },
  previewInfoVal: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
    textAlign: "right",
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  stickyFooter: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "#07070E",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  primaryBtn: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryBtn: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    borderRadius: 88,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
});
