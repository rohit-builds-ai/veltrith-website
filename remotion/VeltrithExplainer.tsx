import type { FC, ReactNode } from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame } from "remotion";

const ACCENT = "#6d5efc";
const ACCENT_BLUE = "#12a4b6";
const ACCENT_TEAL = "#2dd4bf";
const ACCENT_AMBER = "#f2a65a";
const TEXT = "#17151a";
const MUTED = "#6b6672";
const BACKGROUND = "#f4f1ec";
const LINE = "rgba(23, 21, 26, 0.12)";
const LI_BLUE = "#0a66c2";
const X_BLUE = "#1d9bf0";
const LI_CANVAS = "#f3f2ef";
const WHITE = "#ffffff";
const INK = "#1d2226";

function LogoMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" aria-hidden="true">
      <path
        fill="#ffffff"
        fillRule="evenodd"
        d="M24 38H68L128 142H188L232 38L128 218ZM104 154H152V190H104Z"
      />
    </svg>
  );
}

const easeOut = Easing.out(Easing.cubic);

function enter(frame: number, start = 0, duration = 10) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
}

function lift(frame: number, start = 0, duration = 12, distance = 24) {
  return interpolate(frame, [start, start + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
}

function SceneShell({
  frame,
  total,
  index,
  label,
  children,
}: {
  frame: number;
  total: number;
  index: number;
  label: string;
  children: ReactNode;
}) {
  const opacity = interpolate(
    frame,
    [0, 5, total - 5, total],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundColor: BACKGROUND,
        color: TEXT,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 78% 24%, ${ACCENT}33, transparent 42%), radial-gradient(circle at 12% 88%, ${ACCENT_TEAL}26, transparent 46%), linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`,
          backgroundSize: "auto, 48px 48px, 48px 48px",
          opacity: 0.7,
        }}
      />
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 48,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "Georgia, serif",
            fontSize: 22,
            letterSpacing: 0.2,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              display: "grid",
              placeItems: "center",
              background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_BLUE})`,
            }}
          >
            <LogoMark size={22} />
          </div>
          VELTRITH
        </div>
      <div
        style={{
          position: "absolute",
          top: 36,
          right: 48,
          color: MUTED,
          fontFamily: "monospace",
          fontSize: 12,
          letterSpacing: 3,
        }}
      >
        {label}
      </div>
      {children}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: 48,
          right: 48,
          display: "flex",
          gap: 8,
        }}
      >
        {[0, 1, 2, 3].map((step) => (
          <div
            key={step}
            style={{
              height: 3,
              flex: 1,
              borderRadius: 999,
              background: step === index ? [ACCENT, ACCENT_BLUE, ACCENT_TEAL, ACCENT_AMBER][index] : LINE,
              opacity: step <= index ? 1 : 0.4,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
}

function Copy({
  kicker,
  title,
  body,
  frame,
}: {
  kicker: string;
  title: string;
  body: string;
  frame: number;
}) {
  return (
    <div
      style={{
        opacity: enter(frame, 2, 10),
        transform: `translateY(${lift(frame, 2, 12)}px)`,
        maxWidth: 390,
      }}
    >
      <div
        style={{
          color: ACCENT,
          fontFamily: "monospace",
          fontSize: 12,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: "Georgia, serif",
          fontSize: 58,
          lineHeight: 1.02,
          letterSpacing: -2,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 20,
          color: MUTED,
          fontSize: 17,
          lineHeight: 1.5,
        }}
      >
        {body}
      </div>
    </div>
  );
}

function Laptop({
  children,
  url,
  frame,
}: {
  children: ReactNode;
  url: string;
  frame: number;
}) {
  const scale = interpolate(frame, [0, 16], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });

  return (
    <div
      style={{
        width: 700,
        borderRadius: 20,
        border: "1px solid #3d3e44",
        padding: "12px 12px 26px",
        background: "linear-gradient(145deg, #0b0b0d, #24252b)",
        boxShadow: "0 44px 120px -50px rgba(0,0,0,0.55)",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          height: 10,
        }}
      >
        <div
          style={{
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#26272c",
          }}
        />
      </div>
      <div
        style={{
          overflow: "hidden",
          borderRadius: 8,
          aspectRatio: "16 / 10",
          background: WHITE,
        }}
      >
        <div
          style={{
            height: 30,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "0 12px",
            borderBottom: "1px solid #3d3e44",
            background: "#1f2024",
          }}
        >
          <div style={{ display: "flex", gap: 5 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
              <div
                key={color}
                style={{ width: 7, height: 7, borderRadius: "50%", background: color }}
              />
            ))}
          </div>
          <div
            style={{
              flex: 1,
              height: 18,
              borderRadius: 999,
              border: "1px solid #3d3e44",
              background: "#2e3036",
              display: "flex",
              alignItems: "center",
              padding: "0 10px",
              color: "#c9c9d0",
              fontFamily: "monospace",
              fontSize: 9,
            }}
          >
            {url}
          </div>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 7,
              display: "grid",
              placeItems: "center",
              background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_BLUE})`,
            }}
          >
            <LogoMark size={16} />
          </div>
        </div>
        <div style={{ height: "calc(100% - 30px)" }}>{children}</div>
      </div>
    </div>
  );
}

function FeedLine({ width }: { width: string }) {
  return (
    <div
      style={{
        height: 4,
        width,
        borderRadius: 999,
        background: "#dfe3e8",
        marginTop: 6,
      }}
    />
  );
}

function LinkedInFeed({ frame }: { frame: number }) {
  const scan = interpolate(frame, [4, 34], [-120, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  return (
    <div style={{ height: "100%", background: LI_CANVAS, color: INK }}>
      <div
        style={{
          height: 34,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 14px",
          background: WHITE,
          borderBottom: "1px solid #dce1e6",
        }}
      >
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: 3,
            display: "grid",
            placeItems: "center",
            background: LI_BLUE,
            color: WHITE,
            fontSize: 10,
            fontWeight: 700,
          }}
        >
          in
        </div>
        <div
          style={{
            width: 150,
            height: 20,
            borderRadius: 3,
            background: "#edf3f8",
            display: "flex",
            alignItems: "center",
            padding: "0 8px",
            color: "#64748b",
            fontSize: 9,
          }}
        >
          Search
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
          {["Home", "Network", "Jobs", "Alerts"].map((item) => (
            <div key={item} style={{ fontSize: 9, color: "#64748b" }}>
              {item}
            </div>
          ))}
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #d8b4fe, #93c5fd)",
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "120px minmax(0, 1fr) 120px",
          gap: 10,
          padding: 10,
          height: "calc(100% - 34px)",
        }}
      >
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6 }}>
            <div style={{ height: 32, background: "linear-gradient(135deg,#dbeafe,#ede9fe)" }} />
            <div style={{ padding: 8, fontSize: 9 }}>
              <strong>Alex Morgan</strong>
              <FeedLine width="80%" />
              <FeedLine width="60%" />
            </div>
          </div>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6, padding: 8, fontSize: 9 }}>
            <strong>Recent</strong>
            <FeedLine width="90%" />
            <FeedLine width="70%" />
          </div>
        </div>

        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6, padding: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 9, color: "#64748b" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#bfdbfe" }} />
              Start a post
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 10, fontSize: 8, color: "#64748b" }}>
              <span>Media</span>
              <span>Event</span>
              <span>Write article</span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              background: WHITE,
              border: `2px solid ${LI_BLUE}`,
              borderRadius: 6,
              padding: 10,
            }}
          >
            <div style={{ position: "absolute", inset: "0 auto 0 0", width: 90, transform: `translateX(${scan}px)`, background: `linear-gradient(90deg, transparent, ${LI_BLUE}55, transparent)` }} />
            <div style={{ fontSize: 8, color: "#64748b" }}>Maya Chen commented on this</div>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#bfdbfe" }} />
              <div>
                <div style={{ fontSize: 10, fontWeight: 700 }}>Maya Chen</div>
                <div style={{ fontSize: 8, color: "#64748b" }}>Head of Product at Northstar · 4h</div>
              </div>
            </div>
            <div style={{ marginTop: 8, fontSize: 9, lineHeight: 1.5 }}>
              The best conversations here aren&apos;t broadcasts. They&apos;re specific replies that move the thread forward.
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 8, borderTop: "1px solid #e8ebee", fontSize: 8, color: "#5f6c7b" }}>
              <span style={{ color: LI_BLUE }}>Like</span>
              <span>Comment</span>
              <span>Repost</span>
              <span>Send</span>
            </div>
          </div>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6, padding: 10 }}>
            <div style={{ fontSize: 8, color: "#64748b" }}>Design Systems Weekly · 6h</div>
            <FeedLine width="90%" />
            <FeedLine width="70%" />
          </div>
        </div>

        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6, padding: 8, fontSize: 9 }}>
            <strong>Add to your feed</strong>
            <FeedLine width="90%" />
            <FeedLine width="80%" />
          </div>
          <div style={{ background: WHITE, border: "1px solid #dfe3e8", borderRadius: 6, padding: 8, fontSize: 9 }}>
            <strong>Today&apos;s pulse</strong>
            <FeedLine width="100%" />
            <FeedLine width="100%" />
          </div>
        </div>
      </div>
    </div>
  );
}

function XFeed({ frame }: { frame: number }) {
  const active = Math.floor(frame / 14) % 3;
  const choices = ["Warm", "Sharp", "Short"];

  return (
    <div style={{ height: "100%", display: "grid", gridTemplateColumns: "110px minmax(0, 1fr) 130px", background: WHITE, color: "#0f1419" }}>
      <div style={{ borderRight: "1px solid #eff3f4", padding: 10, display: "flex", flexDirection: "column", gap: 7 }}>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>𝕏</div>
        {["Home", "Explore", "Notifications", "Messages", "Grok", "Bookmarks", "Profile", "More"].map((item, index) => (
          <div key={item} style={{ fontSize: 9, fontWeight: index === 0 ? 700 : 400 }}>
            {item}
          </div>
        ))}
        <div style={{ marginTop: 6, height: 24, borderRadius: 999, background: X_BLUE, color: WHITE, display: "grid", placeItems: "center", fontSize: 9, fontWeight: 700 }}>
          Post
        </div>
      </div>
      <div style={{ borderRight: "1px solid #eff3f4" }}>
        <div style={{ display: "flex", height: 32, borderBottom: "1px solid #eff3f4" }}>
          <div style={{ flex: 1, display: "grid", placeItems: "center", borderBottom: `3px solid ${X_BLUE}`, fontSize: 10, fontWeight: 700 }}>For you</div>
          <div style={{ flex: 1, display: "grid", placeItems: "center", color: "#536471", fontSize: 10 }}>Following</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 8, padding: 10, borderBottom: "1px solid #eff3f4" }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#bae6fd,#818cf8)" }} />
          <div>
            <div style={{ color: "#8b98a5", fontSize: 10 }}>What is happening?!</div>
            <div style={{ marginTop: 10, display: "flex", gap: 12, color: X_BLUE, fontSize: 9 }}>Image · Emoji · Schedule · Location</div>
          </div>
        </div>
        <div style={{ background: "#f7fbff", boxShadow: `inset 3px 0 ${X_BLUE}`, display: "grid", gridTemplateColumns: "24px 1fr", gap: 8, padding: 10, borderBottom: "1px solid #eff3f4" }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#bae6fd,#818cf8)" }} />
          <div>
            <div style={{ fontSize: 9 }}>
              <strong>Maya Chen</strong> <span style={{ color: "#536471" }}>@maya.builds · 2h</span>
            </div>
            <div style={{ marginTop: 5, fontSize: 10, lineHeight: 1.5 }}>
              A good comment is a tiny product. It has a point of view, respects the reader&apos;s time, and leaves room for a reply.
            </div>
            <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", color: "#536471", fontSize: 8 }}>
              <span>412 replies</span>
              <span>2.8K reposts</span>
              <span style={{ color: "#f91880" }}>14K likes</span>
              <span>96K views</span>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 8, padding: 10 }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#fbcfe8,#a78bfa)" }} />
          <div>
            <div style={{ fontSize: 9 }}>
              <strong>Northstar</strong> <span style={{ color: "#536471" }}>@northstar · 4h</span>
            </div>
            <FeedLine width="90%" />
            <FeedLine width="70%" />
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8, alignContent: "start", padding: 10 }}>
        <div style={{ height: 22, borderRadius: 999, background: "#eff3f4", display: "flex", alignItems: "center", padding: "0 8px", color: "#536471", fontSize: 9 }}>Search</div>
        <div style={{ background: "#f7f9f9", borderRadius: 6, padding: 8, fontSize: 9 }}>
          <strong>What&apos;s happening</strong>
          <FeedLine width="100%" />
          <FeedLine width="80%" />
          <FeedLine width="90%" />
        </div>
        <div style={{ background: "#f7f9f9", borderRadius: 6, padding: 8, fontSize: 9 }}>
          <strong>Who to follow</strong>
          <FeedLine width="90%" />
          <FeedLine width="70%" />
        </div>
        <div style={{ marginTop: 2, display: "grid", gap: 5 }}>
          {choices.map((choice, index) => (
            <div
              key={choice}
              style={{
                borderRadius: 5,
                padding: "5px 0",
                textAlign: "center",
                fontSize: 8,
                letterSpacing: 1,
                textTransform: "uppercase",
                border: `1px solid ${index === active ? X_BLUE : "#dfe3e8"}`,
                background: index === active ? X_BLUE : "transparent",
                color: index === active ? WHITE : "#536471",
              }}
            >
              {choice}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Popup({
  frame,
  title,
  quote,
  active,
}: {
  frame: number;
  title: string;
  quote: string;
  active: string;
}) {
  const progress = enter(frame, 10, 14);
  const translate = lift(frame, 10, 14, 24);
  const choices = ["Warm", "Sharp", "Short"];

  return (
    <div
      style={{
        position: "absolute",
        right: 54,
        bottom: 76,
        width: 300,
        borderRadius: 18,
        border: "1px solid #34353c",
        padding: 16,
        background: "rgba(23,24,29,0.96)",
        color: "#eceaf1",
        boxShadow: "0 30px 80px -30px rgba(0,0,0,0.5)",
        opacity: progress,
        transform: `translateY(${translate}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 10, background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_BLUE})`, display: "grid", placeItems: "center" }}>
          <LogoMark size={20} />
        </div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 17 }}>Veltrith</div>
        <div style={{ marginLeft: "auto", color: "#b9b7c4", fontFamily: "monospace", fontSize: 8, letterSpacing: 1 }}>DRAFT READY</div>
      </div>
      <div style={{ marginTop: 14, color: ACCENT, fontFamily: "monospace", fontSize: 9, letterSpacing: 3, textTransform: "uppercase" }}>Reading the room</div>
      <div style={{ marginTop: 6, fontFamily: "Georgia, serif", fontSize: 22, lineHeight: 1.15 }}>{title}</div>
      <div style={{ marginTop: 12, borderRadius: 10, border: "1px solid #34353c", padding: 10, color: "#eceaf1", fontSize: 11, lineHeight: 1.5 }}>
        {quote}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 12 }}>
        {choices.map((choice) => (
          <div
            key={choice}
            style={{
              borderRadius: 8,
              padding: "7px 0",
              textAlign: "center",
              fontFamily: "monospace",
              fontSize: 8,
              letterSpacing: 1,
              textTransform: "uppercase",
              border: `1px solid ${choice === active ? ACCENT : "#34353c"}`,
              background: choice === active ? `linear-gradient(120deg, ${ACCENT}, ${ACCENT_BLUE})` : "transparent",
              color: choice === active ? WHITE : "#b9b7c4",
            }}
          >
            {choice}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, paddingTop: 10, borderTop: "1px solid #34353c", color: "#b9b7c4", fontFamily: "monospace", fontSize: 8, letterSpacing: 1 }}>
        <span>1 reply today</span>
        <span>4h quiet window</span>
      </div>
    </div>
  );
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        padding: "80px 56px",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 150,
          width: 390,
        }}
      >
        {children}
      </div>
      <div style={{ width: 700 }} />
    </div>
  );
}

function NoticeScene() {
  const frame = useCurrentFrame();
  return (
    <SceneShell frame={frame} total={42} index={0} label="01 / NOTICE">
      <Stage>
        <Copy
          frame={frame}
          kicker="One reply at a time"
          title="Open the feed."
          body="Veltrith reads the post in front of you and drafts one reply worth your attention."
        />
      </Stage>
      <div style={{ position: "absolute", right: 56, top: 140 }}>
        <Laptop url="linkedin.com/feed" frame={frame}>
          <LinkedInFeed frame={frame} />
        </Laptop>
      </div>
      <Popup
        frame={frame}
        title="Signal detected"
        quote="A specific question, not a broadcast. Worth a thoughtful reply."
        active="Comment"
      />
    </SceneShell>
  );
}

function DecideScene() {
  const frame = useCurrentFrame();
  return (
    <SceneShell frame={frame} total={42} index={1} label="02 / DECIDE">
      <Stage>
        <Copy
          frame={frame}
          kicker="Your voice"
          title="Read one draft."
          body="Warm, sharp, or short. Choose the tone, edit the reply, and keep the last word."
        />
      </Stage>
      <div style={{ position: "absolute", right: 56, top: 140 }}>
        <Laptop url="x.com/home" frame={frame}>
          <XFeed frame={frame} />
        </Laptop>
      </div>
      <Popup
        frame={frame}
        title="Context matched"
        quote="This thread is asking for lived experience. Add one detail, then leave."
        active="Comment"
      />
    </SceneShell>
  );
}

function GuardrailsScene() {
  const frame = useCurrentFrame();
  return (
    <SceneShell frame={frame} total={42} index={2} label="03 / GUARD">
      <Stage>
        <Copy
          frame={frame}
          kicker="Clear boundaries"
          title="Limits stay visible."
          body="One reply today, quiet windows, and review mode keep the loop small and deliberate."
        />
      </Stage>
      <div style={{ position: "absolute", right: 56, top: 140 }}>
        <Laptop url="linkedin.com/feed" frame={frame}>
          <LinkedInFeed frame={frame} />
        </Laptop>
      </div>
      <Popup
        frame={frame}
        title="Limits in force"
        quote="Review mode is on. The comment waits in your editor. No automatic likes."
        active="Skip"
      />
    </SceneShell>
  );
}

function ActScene() {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [4, 20], [0.86, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOut,
  });
  const opacity = enter(frame, 4, 12);

  return (
    <SceneShell frame={frame} total={42} index={3} label="04 / ACT">
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <div style={{ color: ACCENT, fontFamily: "monospace", fontSize: 13, letterSpacing: 4, textTransform: "uppercase" }}>
          You press send
        </div>
        <div style={{ marginTop: 18, fontFamily: "Georgia, serif", fontSize: 78, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>
          One reply. Then back to work.
        </div>
        <div style={{ marginTop: 20, color: MUTED, fontFamily: "monospace", fontSize: 12, letterSpacing: 3 }}>
          CHROME EXTENSION · LINKEDIN + X · YOUR EDIT, YOUR SEND
        </div>
      </div>
    </SceneShell>
  );
}

export const VeltrithExplainer: FC = () => (
  <AbsoluteFill style={{ backgroundColor: BACKGROUND, color: TEXT }}>
    <Sequence from={0} durationInFrames={42}>
      <NoticeScene />
    </Sequence>
    <Sequence from={42} durationInFrames={42}>
      <DecideScene />
    </Sequence>
    <Sequence from={84} durationInFrames={42}>
      <GuardrailsScene />
    </Sequence>
    <Sequence from={126} durationInFrames={42}>
      <ActScene />
    </Sequence>
  </AbsoluteFill>
);
