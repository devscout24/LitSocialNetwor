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

/* ═══════════════════════════════════════════════════════════════════════════
 * 1. TWO-FACTOR AUTHENTICATION FLOW (All 9 Figma 2FA Screens: 607:13141..13736)
 * ═══════════════════════════════════════════════════════════════════════════ */
type TwoFaStep =
  | "intro"
  | "add-number"
  | "verify-add"
  | "added"
  | "identity-for-change"
  | "change-number"
  | "verify-change"
  | "identity-for-disable";

function maskPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const last4 = digits.slice(-4) || "4821";
  return `+880 ••••••${last4}`;
}

export function TwoFactorFlow({
  topPad,
  bottomPad,
  initialEnabled,
  initialPhone,
  onBack,
  onStatusChange,
}: {
  topPad: number;
  bottomPad: number;
  initialEnabled: boolean;
  initialPhone: string;
  onBack: () => void;
  onStatusChange: (enabled: boolean, phone: string) => void;
}) {
  const [step, setStep] = useState<TwoFaStep>(
    initialEnabled ? "added" : "intro",
  );
  const [phone, setPhone] = useState(initialPhone || "+88 01720 822674");
  const [newPhone, setNewPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [showDisableModal, setShowDisableModal] = useState(false);

  const handleBack = () => {
    setOtp("");
    setOtpError(null);
    if (step === "intro" || step === "added") {
      onBack();
      return;
    }
    if (step === "add-number") {
      setStep("intro");
    } else if (step === "verify-add") {
      setStep("add-number");
    } else if (
      step === "identity-for-change" ||
      step === "identity-for-disable"
    ) {
      setStep("added");
    } else if (step === "change-number") {
      setStep("added");
    } else if (step === "verify-change") {
      setStep("change-number");
    }
  };

  const renderOtpBoxes = () => {
    const chars = otp.padEnd(6, " ").split("").slice(0, 6);
    return (
      <View style={styles.otpContainer}>
        <View style={styles.otpBoxesRow}>
          {chars.map((ch, idx) => (
            <View
              key={idx}
              style={[
                styles.otpBox,
                otp.length === idx && styles.otpBoxActive,
              ]}
            >
              <Text style={styles.otpDigit}>{ch.trim()}</Text>
            </View>
          ))}
        </View>
        <TextInput
          style={styles.otpHiddenInput}
          value={otp}
          onChangeText={(val) => {
            setOtpError(null);
            setOtp(val.replace(/\D/g, "").slice(0, 6));
          }}
          keyboardType="number-pad"
          maxLength={6}
          placeholder="Tap here to enter 6-digit code (e.g. 123456)"
          placeholderTextColor="rgba(255,255,255,0.4)"
        />
        {otpError ? <Text style={styles.errorText}>{otpError}</Text> : null}
      </View>
    );
  };

  const verifyOtpAndProceed = (onSuccess: () => void) => {
    if (otp.length < 6) {
      setOtpError("Please enter all 6 digits (any 6 digits work in demo mode).");
      return;
    }
    setOtp("");
    setOtpError(null);
    onSuccess();
  };

  const headerTitle =
    step === "change-number"
      ? "Change Phone Number"
      : step === "identity-for-change" || step === "identity-for-disable"
        ? "Verify Your Identity"
        : step === "verify-change"
          ? "Verify Phone Number"
          : "Two-Factor Authentication";

  return (
    <View style={styles.root}>
      <GradientWave height={275} />

      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={handleBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>{headerTitle}</Text>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.body,
          { paddingBottom: Math.max(bottomPad + 32, 40) },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. Intro Screen (607:13141) */}
        {step === "intro" && (
          <View style={styles.centerBlock}>
            <View style={styles.shieldCircle}>
              <FigmaSvg name="icon_lock_small" width={28} height={32} />
            </View>
            <Text style={styles.bigTitle}>Secure your account</Text>
            <Text style={styles.bodyDesc}>
              {`Two-factor authentication adds an extra layer of security to your account. When enabled, you'll need to enter a code from your phone whenever you sign in.`}
            </Text>
            <Pressable
              style={[styles.primaryBtn, { marginTop: 12 }]}
              onPress={() => setStep("add-number")}
            >
              <Text style={styles.primaryBtnText}>
                Enable Two-Factor Authentication
              </Text>
            </Pressable>
          </View>
        )}

        {/* 2. Add Number Screen (607:13397) */}
        {step === "add-number" && (
          <View style={styles.formBlock}>
            <Text style={styles.bigTitleLeft}>Enter your phone number</Text>
            <Text style={styles.bodyDescLeft}>
              {`We'll send a verification code via SMS to confirm your number.`}
            </Text>
            <View style={styles.pillWrap}>
              <TextInput
                style={styles.pillInput}
                value={phone}
                onChangeText={setPhone}
                placeholder="+88 01720 822674"
                placeholderTextColor="rgba(255,255,255,0.35)"
                keyboardType="phone-pad"
              />
            </View>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                setOtp("");
                setStep("verify-add");
              }}
            >
              <Text style={styles.primaryBtnText}>Send Code</Text>
            </Pressable>
          </View>
        )}

        {/* 3. Verify Number Screen (607:13487) */}
        {step === "verify-add" && (
          <View style={styles.formBlock}>
            <Text style={styles.bigTitleLeft}>
              Enter the 6-digit code sent to
            </Text>
            <Text style={styles.orangeHighlight}>{phone}</Text>
            {renderOtpBoxes()}
            <Pressable
              style={styles.primaryBtn}
              onPress={() =>
                verifyOtpAndProceed(() => {
                  onStatusChange(true, phone);
                  setStep("added");
                })
              }
            >
              <Text style={styles.primaryBtnText}>Verify & Enable 2FA</Text>
            </Pressable>
          </View>
        )}

        {/* 4. 2FA Added / Active Screen (607:13180) */}
        {step === "added" && (
          <View style={styles.formBlock}>
            <View style={styles.activeBadgeCard}>
              <View style={styles.activeCheckCircle}>
                <FigmaSvg name="icon_checkbox_checked" width={28} height={28} />
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.activeBadgeTitle}>
                  Two-factor authentication is on
                </Text>
                <Text style={styles.bodyDescLeft}>
                  {`Your account is protected with an extra layer of security. You'll need to enter a verification code when signing in from a new device.`}
                </Text>
              </View>
            </View>

            <View style={styles.glassCard}>
              <Text style={styles.cardGroupLabel}>Authentication Method</Text>
              <View style={styles.methodRow}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.methodTitle}>SMS</Text>
                  <Text style={styles.methodSub}>{maskPhone(phone)}</Text>
                </View>
                <Pressable
                  style={styles.changePill}
                  onPress={() => {
                    setOtp("");
                    setStep("identity-for-change");
                  }}
                >
                  <Text style={styles.changePillText}>Change Number</Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              style={styles.dangerCard}
              onPress={() => setShowDisableModal(true)}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.dangerTitle}>
                  Disable Two-Factor Authentication
                </Text>
                <Text style={styles.methodSub}>
                  Remove this extra layer of security
                </Text>
              </View>
              <FigmaSvg name="settings_trash" />
            </Pressable>
          </View>
        )}

        {/* 5. Identity Verification (607:13539 & 607:13593) */}
        {(step === "identity-for-change" ||
          step === "identity-for-disable") && (
          <View style={styles.formBlock}>
            <Text style={styles.bigTitleLeft}>Enter verification code</Text>
            <Text style={styles.bodyDescLeft}>
              We sent a 6-digit code to your phone number linked with 2FA.
            </Text>
            <Text style={styles.orangeHighlight}>{maskPhone(phone)}</Text>
            {renderOtpBoxes()}
            <Pressable
              style={styles.primaryBtn}
              onPress={() =>
                verifyOtpAndProceed(() => {
                  if (step === "identity-for-change") {
                    setNewPhone("");
                    setStep("change-number");
                  } else {
                    onStatusChange(false, phone);
                    setStep("intro");
                  }
                })
              }
            >
              <Text style={styles.primaryBtnText}>Verify Identity</Text>
            </Pressable>
          </View>
        )}

        {/* 6. Change Number (607:13441) */}
        {step === "change-number" && (
          <View style={styles.formBlock}>
            <View style={styles.glassCard}>
              <Text style={styles.cardGroupLabel}>Current Phone Number</Text>
              <Text style={styles.methodTitle}>{maskPhone(phone)}</Text>
            </View>
            <View style={{ gap: 8 }}>
              <Text style={styles.cardGroupLabel}>New Phone Number</Text>
              <View style={styles.pillWrap}>
                <TextInput
                  style={styles.pillInput}
                  value={newPhone}
                  onChangeText={setNewPhone}
                  placeholder="+1 (555) 234-5678"
                  placeholderTextColor="rgba(255,255,255,0.35)"
                  keyboardType="phone-pad"
                />
              </View>
              <Text style={styles.methodSub}>
                This number will be used for two-factor authentication.
              </Text>
            </View>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => {
                if (!newPhone.trim()) return;
                setOtp("");
                setStep("verify-change");
              }}
            >
              <Text style={styles.primaryBtnText}>Send Verification Code</Text>
            </Pressable>
          </View>
        )}

        {/* 7. Verify Changed Number (607:13736) */}
        {step === "verify-change" && (
          <View style={styles.formBlock}>
            <Text style={styles.bigTitleLeft}>Enter the 6-digit code</Text>
            <Text style={styles.bodyDescLeft}>
              We sent a code to {maskPhone(newPhone)}
            </Text>
            {renderOtpBoxes()}
            <Pressable
              style={styles.primaryBtn}
              onPress={() =>
                verifyOtpAndProceed(() => {
                  const updated = newPhone.trim() || phone;
                  setPhone(updated);
                  onStatusChange(true, updated);
                  setStep("added");
                })
              }
            >
              <Text style={styles.primaryBtnText}>Confirm New Number</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {/* 8. Disable Warning Modal Overlay (607:13240) */}
      {showDisableModal && (
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <GradientWave variant="modal" height={120} />
            <Text style={styles.modalTitle}>
              Disable Two-Factor Authentication?
            </Text>
            <Text style={styles.modalDesc}>
              Your account will have less protection without two-factor
              authentication. You can enable it again anytime.
            </Text>
            <View style={styles.modalActionsRow}>
              <Pressable
                style={[styles.secondaryBtn, { flex: 1 }]}
                onPress={() => setShowDisableModal(false)}
              >
                <Text style={styles.secondaryBtnText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.dangerBtn, { flex: 1 }]}
                onPress={() => {
                  setShowDisableModal(false);
                  setOtp("");
                  setStep("identity-for-disable");
                }}
              >
                <Text style={styles.primaryBtnText}>Disable</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 2. HELP CENTER SCREEN (607:13647)
 * ═══════════════════════════════════════════════════════════════════════════ */
const HELP_FAQS = [
  {
    q: "How do I RSVP for an event?",
    a: "Open any event from the Events or Discover tab, tap Purchase & RSVP, choose your ticket tier (or free RSVP), and confirm.",
  },
  {
    q: "Can I cancel my ticket?",
    a: "Tickets are non-refundable once purchased. You can transfer your ticket to another user by contacting our support team within 48 hours of purchase.",
  },
  {
    q: "How does the Vibe system work?",
    a: "Vibing is how you follow creators and event hosts on LIT Social. Tap Vibe on any profile or Discover suggestion to see their posts and stories in your feed.",
  },
  {
    q: "How do I report inappropriate content?",
    a: "Tap the three-dot menu on any post, story, or event and choose Report. Our safety team reviews all reports within 24 hours.",
  },
  {
    q: "Can I make my account private?",
    a: "Yes! Go to Settings → Privacy & Safety and toggle Private Account on so only approved followers can view your posts and stories.",
  },
  {
    q: "How do I delete my account?",
    a: "Go to Settings → Account Action → Delete Account. Your profile will be deactivated and scheduled for permanent deletion.",
  },
];

export function HelpCenterScreen({
  topPad,
  bottomPad,
  onBack,
  onToast,
}: {
  topPad: number;
  bottomPad: number;
  onBack: () => void;
  onToast: (msg: string) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(1);

  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={onBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Help Center</Text>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.body,
          { paddingBottom: Math.max(bottomPad + 32, 40) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.cardGroupLabel}>Frequently Asked</Text>
        <View style={styles.glassCard}>
          {HELP_FAQS.map((item, idx) => {
            const expanded = openIdx === idx;
            return (
              <View key={item.q}>
                {idx > 0 && <View style={styles.divider} />}
                <Pressable
                  style={styles.faqHeader}
                  onPress={() => setOpenIdx(expanded ? null : idx)}
                >
                  <Text style={styles.faqQuestion}>{item.q}</Text>
                  <Text style={styles.faqChevron}>
                    {expanded ? "−" : "+"}
                  </Text>
                </Pressable>
                {expanded && <Text style={styles.faqAnswer}>{item.a}</Text>}
              </View>
            );
          })}
        </View>

        <Text style={[styles.cardGroupLabel, { marginTop: 8 }]}>
          Contact Support
        </Text>
        <View style={styles.glassCard}>
          <Pressable
            style={styles.supportRow}
            onPress={() => onToast("Live Chat support agent connected (Demo)")}
          >
            <View style={styles.supportIconCircle}>
              <FigmaSvg name="icon_comment" width={18} height={18} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.methodTitle}>Live Chat</Text>
              <Text style={styles.methodSub}>Usually responds in minutes</Text>
            </View>
          </Pressable>
          <View style={styles.divider} />
          <Pressable
            style={styles.supportRow}
            onPress={() => onToast("Email support: support@litsocial.app")}
          >
            <View style={styles.supportIconCircle}>
              <FigmaSvg name="icon_share_box" width={18} height={18} />
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.methodTitle}>Email Support</Text>
              <Text style={styles.methodSub}>support@litsocial.app</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 3. RATE LIT SOCIAL MODAL (607:13314)
 * ═══════════════════════════════════════════════════════════════════════════ */
export function RateAppModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (stars: number, note: string) => void;
}) {
  const [stars, setStars] = useState(5);
  const [note, setNote] = useState("");

  return (
    <View style={styles.modalBackdrop}>
      <View style={styles.modalCard}>
        <GradientWave variant="modal" height={120} />
        <Pressable style={styles.modalCloseCorner} onPress={onClose}>
          <FigmaSvg name="icon_close" width={16} height={16} />
        </Pressable>
        <Text style={styles.modalTitle}>Enjoying Lit Social?</Text>
        <Text style={styles.modalDesc}>{`Let us know how we're doing`}</Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable
              key={n}
              style={[styles.starBtn, n <= stars && styles.starBtnActive]}
              onPress={() => setStars(n)}
            >
              <Text
                style={[
                  styles.starText,
                  n <= stars ? styles.starTextActive : styles.starTextMuted,
                ]}
              >
                ★
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={[styles.pillWrap, { width: "100%" }]}>
          <TextInput
            style={styles.pillInput}
            value={note}
            onChangeText={setNote}
            placeholder="Optional feedback..."
            placeholderTextColor="rgba(255,255,255,0.4)"
          />
        </View>

        <Pressable
          style={styles.primaryBtn}
          onPress={() => onSubmit(stars, note)}
        >
          <Text style={styles.primaryBtnText}>Submit Rating ({stars}/5)</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 4. NOTIFICATIONS SCREEN (Triggered from Home Top-Right Bell Icon)
 * ═══════════════════════════════════════════════════════════════════════════ */
export interface DemoNotification {
  id: string;
  avatar: ImageSourcePropType;
  actor: string;
  message: string;
  timeAgo: string;
  unread: boolean;
}

export const INITIAL_NOTIFICATIONS: DemoNotification[] = [
  {
    id: "n1",
    avatar: FIGMA_IMAGES.avatar_maya,
    actor: "Maya Chen",
    message: "liked your post from Neon Nights: The Underground.",
    timeAgo: "5m ago",
    unread: true,
  },
  {
    id: "n2",
    avatar: FIGMA_IMAGES.user_emma,
    actor: "Emma Wilson",
    message: "started vibing with you.",
    timeAgo: "32m ago",
    unread: true,
  },
  {
    id: "n3",
    avatar: FIGMA_IMAGES.story_athik,
    actor: "athik.design",
    message: "invited you to Sunset Groove: A Summer Festival.",
    timeAgo: "2h ago",
    unread: true,
  },
  {
    id: "n4",
    avatar: FIGMA_IMAGES.user_olivia,
    actor: "Olivia Brown",
    message: "commented: \"This rooftop set was unreal!!\"",
    timeAgo: "4h ago",
    unread: false,
  },
  {
    id: "n5",
    avatar: FIGMA_IMAGES.event_thumb,
    actor: "LIT Tickets",
    message: "Your QR ticket for Warehouse 23 is ready.",
    timeAgo: "1d ago",
    unread: false,
  },
];

export function NotificationsScreen({
  topPad,
  bottomPad,
  items,
  onBack,
  onMarkAllRead,
  onOpenItem,
}: {
  topPad: number;
  bottomPad: number;
  items: DemoNotification[];
  onBack: () => void;
  onMarkAllRead: () => void;
  onOpenItem: (item: DemoNotification) => void;
}) {
  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={onBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Pressable onPress={onMarkAllRead} hitSlop={10}>
          <Text style={styles.markReadText}>Mark all read</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.body,
          { paddingBottom: Math.max(bottomPad + 28, 36) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {items.map((n) => (
          <Pressable
            key={n.id}
            style={[styles.notifCard, n.unread && styles.notifCardUnread]}
            onPress={() => onOpenItem(n)}
          >
            <Image source={n.avatar} style={styles.notifAvatar} />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.notifText}>
                <Text style={styles.notifActor}>{n.actor} </Text>
                {n.message}
              </Text>
              <Text style={styles.methodSub}>{n.timeAgo}</Text>
            </View>
            {n.unread && <View style={styles.unreadDot} />}
          </Pressable>
        ))}
      </ScrollView>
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
  markReadText: {
    color: "#ED4113",
    fontSize: 13,
    fontWeight: "500",
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 16,
  },
  centerBlock: {
    alignItems: "center",
    paddingTop: 40,
    gap: 14,
  },
  shieldCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(237,65,19,0.16)",
    borderWidth: 1,
    borderColor: "rgba(237,65,19,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  bigTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
  },
  bodyDesc: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  formBlock: {
    gap: 16,
  },
  bigTitleLeft: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
  bodyDescLeft: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    lineHeight: 19,
  },
  orangeHighlight: {
    color: "#ED4113",
    fontSize: 15,
    fontWeight: "600",
  },
  pillWrap: {
    height: 46,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.12)",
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
  otpContainer: {
    gap: 12,
  },
  otpBoxesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  otpBoxActive: {
    borderColor: "#ED4113",
  },
  otpDigit: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
  otpHiddenInput: {
    height: 44,
    borderRadius: 88,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 16,
    color: "#FFFFFF",
    fontSize: 14,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  errorText: {
    color: "#FF8787",
    fontSize: 12,
  },
  activeBadgeCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "rgba(237,65,19,0.1)",
    borderWidth: 1,
    borderColor: "rgba(237,65,19,0.3)",
    borderRadius: 18,
    padding: 14,
  },
  activeCheckCircle: {
    marginTop: 2,
  },
  activeBadgeTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  glassCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 18,
    padding: 14,
    gap: 10,
  },
  cardGroupLabel: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 12,
    fontWeight: "500",
  },
  methodRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  methodTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  methodSub: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 12,
  },
  changePill: {
    backgroundColor: "rgba(237,65,19,0.18)",
    borderWidth: 1,
    borderColor: "#ED4113",
    borderRadius: 88,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  changePillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  dangerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(239,68,68,0.08)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.28)",
    borderRadius: 18,
    padding: 14,
  },
  dangerTitle: {
    color: "#EF4444",
    fontSize: 14,
    fontWeight: "500",
  },
  primaryBtn: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryBtn: {
    backgroundColor: "rgba(255,255,255,0.06)",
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
  dangerBtn: {
    backgroundColor: "#EF4444",
    borderRadius: 88,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    marginVertical: 4,
  },
  faqHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    gap: 10,
  },
  faqQuestion: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
  },
  faqChevron: {
    color: "#ED4113",
    fontSize: 18,
    fontWeight: "600",
  },
  faqAnswer: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    lineHeight: 19,
    paddingBottom: 10,
  },
  supportRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 6,
  },
  supportIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(237,65,19,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(7,7,14,0.75)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    zIndex: 90,
  },
  modalCard: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: "#0D0D18",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    padding: 20,
    gap: 14,
    alignItems: "center",
    overflow: "hidden",
    position: "relative",
  },
  modalCloseCorner: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  modalTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 6,
  },
  modalDesc: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },
  modalActionsRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
    marginTop: 4,
  },
  starsRow: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 4,
  },
  starBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  starBtnActive: {
    backgroundColor: "rgba(255,185,0,0.18)",
    borderWidth: 1,
    borderColor: "rgba(255,185,0,0.45)",
  },
  starText: {
    fontSize: 22,
  },
  starTextActive: {
    color: "#FFB900",
  },
  starTextMuted: {
    color: "rgba(255,255,255,0.28)",
  },
  notifCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    padding: 12,
  },
  notifCardUnread: {
    backgroundColor: "rgba(237,65,19,0.08)",
    borderColor: "rgba(237,65,19,0.25)",
  },
  notifAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  notifText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
    lineHeight: 18,
  },
  notifActor: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ED4113",
  },
});
