import { useState } from "react";

const C = {
  bg: "#07070f",
  surface: "#0d0d1c",
  card: "#11111f",
  cardHover: "#151528",
  border: "#1c1c30",
  borderHover: "#2a2a48",
  text: "#e8e8ff",
  muted: "#40405a",
  dim: "#1a1a2e",
  green: "#4ade80",
  amber: "#f59e0b",
  indigo: "#818cf8",
  orange: "#f97316",
  emerald: "#10b981",
  cyan: "#22d3ee",
  pink: "#e879f9",
  red: "#f87171",
  slate: "#6b7280",
  violet: "#a78bfa",
};

const TAG = {
  reviewer: { label: "Reviewer", color: C.green },
  system: { label: "System", color: C.indigo },
  mod: { label: "Mod", color: C.orange },
  optional: { label: "Optional", color: C.amber },
  required: { label: "Required", color: C.red },
  earning: { label: "Earning", color: C.emerald },
  pathA: { label: "Path A Only", color: C.green },
  pathB: { label: "Path B Only", color: C.amber },
  optin: { label: "Opt-in", color: C.slate },
};

function Tag({ t }) {
  return (
    <span style={{
      fontSize: 9, padding: "2px 7px", borderRadius: 100,
      background: t.color + "20", color: t.color,
      border: `1px solid ${t.color}35`,
      fontWeight: 700, letterSpacing: "0.4px",
      textTransform: "uppercase", whiteSpace: "nowrap",
      fontFamily: "'DM Mono', monospace",
    }}>{t.label}</span>
  );
}

function Connector({ color = C.indigo, short = false }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "2px 0" }}>
      <div style={{
        width: 1, height: short ? 18 : 24,
        background: `linear-gradient(to bottom, ${color}70, ${color}20)`,
      }} />
    </div>
  );
}

function StepCard({ num, icon, title, sub, tags = [], detail, color = C.indigo, pathOnly }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        background: open ? C.cardHover : C.card,
        border: `1px solid ${open ? color + "45" : C.border}`,
        borderLeft: `2px solid ${color}`,
        borderRadius: 10,
        padding: "13px 15px",
        cursor: "pointer",
        transition: "all 0.18s ease",
        userSelect: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 7,
          background: color + "18",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, flexShrink: 0,
        }}>{icon}</div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap", marginBottom: 2 }}>
            {num && <span style={{ fontSize: 10, color: C.muted, fontFamily: "'DM Mono', monospace" }}>#{num}</span>}
            <span style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{title}</span>
            {tags.map((t, i) => <Tag key={i} t={t} />)}
          </div>
          <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{sub}</div>

          {open && detail && (
            <div style={{
              marginTop: 10, paddingTop: 10,
              borderTop: `1px solid ${C.dim}`,
              fontSize: 11, color: "#7070a0",
              lineHeight: 1.9, whiteSpace: "pre-line",
            }}>{detail}</div>
          )}
        </div>

        <div style={{
          fontSize: 8, color: C.muted, flexShrink: 0,
          marginTop: 4, transition: "transform 0.18s",
          transform: open ? "rotate(180deg)" : "none",
        }}>▼</div>
      </div>
    </div>
  );
}

function SectionLabel({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 9px" }}>
      <div style={{ flex: 1, height: 1, background: C.dim }} />
      <span style={{
        fontSize: 9, color: C.muted, fontWeight: 700,
        letterSpacing: "1.8px", textTransform: "uppercase",
        fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap",
      }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: C.dim }} />
    </div>
  );
}

function BranchLabel({ label, color }) {
  return (
    <div style={{
      textAlign: "center", padding: "5px 10px",
      background: color + "12", border: `1px solid ${color}28`,
      borderRadius: 7, fontSize: 9, fontWeight: 700,
      color: color, letterSpacing: "1px",
      textTransform: "uppercase",
      fontFamily: "'DM Mono', monospace",
    }}>{label}</div>
  );
}

function Merge() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 12px" }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${C.green}40, ${C.indigo}15)` }} />
      <div style={{
        padding: "5px 14px", background: C.surface,
        border: `1px solid ${C.border}`, borderRadius: 100,
        fontSize: 9, color: C.muted, fontWeight: 700,
        letterSpacing: "1px", textTransform: "uppercase",
        whiteSpace: "nowrap", fontFamily: "'DM Mono', monospace",
      }}>Both Paths Continue</div>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, ${C.green}40, ${C.indigo}15)` }} />
    </div>
  );
}

export default function ReviewerJourney() {
  const [filter, setFilter] = useState("all");

  return (
    <div style={{
      background: C.bg, minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif",
      color: C.text, padding: "36px 20px 56px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07070f; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #07070f; }
        ::-webkit-scrollbar-thumb { background: #1e1e30; border-radius: 4px; }
        .step-card:hover { background: #151528 !important; }
      `}</style>

      <div style={{ maxWidth: 840, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            display: "inline-block",
            background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: 100, padding: "4px 14px",
            fontSize: 9, color: C.muted,
            letterSpacing: "1.8px", textTransform: "uppercase",
            fontFamily: "'DM Mono', monospace", marginBottom: 12,
          }}>Bluntly.ph · Reviewer Journey Map</div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 28, fontWeight: 800, lineHeight: 1.1,
            background: `linear-gradient(125deg, ${C.indigo}, ${C.green} 60%, ${C.emerald})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}>Write a Review</h1>

          <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
            Both paths mapped · Click any step to expand · <span style={{ color: C.green }}>Green = Path A (found)</span> · <span style={{ color: C.amber }}>Amber = Path B (not found)</span>
          </p>
        </div>

        {/* Legend */}
        <div style={{
          display: "flex", gap: 14, justifyContent: "center",
          flexWrap: "wrap", marginBottom: 24,
        }}>
          {[
            { label: "Reviewer Action", color: C.green },
            { label: "System", color: C.indigo },
            { label: "Mod Action", color: C.orange },
            { label: "Optional", color: C.amber },
            { label: "Earning", color: C.emerald },
          ].map(item => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: C.muted }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
              {item.label}
            </div>
          ))}
        </div>

        {/* ── STAGE 1 ── */}
        <SectionLabel label="Stage 1 — Finding the Product" />

        <StepCard
          num={1} icon="✍️"
          title="Tap 'Write a Review'"
          sub="Entry point from homepage, product page, or personal dashboard"
          tags={[TAG.reviewer]} color={C.green}
          detail="Accessible from multiple surfaces. No product pre-selection at this point — the reviewer starts fresh. Mobile-first tap target, prominent placement on all surfaces."
        />
        <Connector color={C.green} />
        <StepCard
          num={2} icon="🔍"
          title="Search for Product"
          sub="Type naturally — 'baseus powerbank', 'yung puting fan' — live fuzzy search, no model numbers needed"
          tags={[TAG.reviewer, TAG.system]} color={C.indigo}
          detail="A single smart input field. Live fuzzy search runs against canonical product names as the reviewer types. Forgiving on spelling, word order, and completeness. Results show product name, category, and existing review count. Up to 5 results surface."
        />

        {/* Branch headers */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "14px 0 10px" }}>
          <div>
            <div style={{ width: 1, height: 16, background: C.green + "50", margin: "0 auto 6px" }} />
            <BranchLabel label="Path A — Product Found" color={C.green} />
          </div>
          <div>
            <div style={{ width: 1, height: 16, background: C.amber + "50", margin: "0 auto 6px" }} />
            <BranchLabel label="Path B — Product Not Found" color={C.amber} />
          </div>
        </div>

        {/* Branch columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          {/* PATH A */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <StepCard
              num="3A" icon="✅"
              title="Match Found"
              sub="Up to 5 results surface — reviewer identifies their product"
              tags={[TAG.pathA]} color={C.green}
              detail="Search results surface the correct canonical record. Reviewer identifies their product by name and category. Review count shown. No confusion about which product to link."
            />
            <Connector color={C.green} short />
            <StepCard
              num="4A" icon="👆"
              title="Tap to Confirm"
              sub="One tap. No URL. No naming. Linked instantly."
              tags={[TAG.pathA, TAG.reviewer]} color={C.green}
              detail="Single tap links the review to the existing canonical product record. Reviewer never touches a URL field, a naming field, or any product metadata. Straight to writing the review."
            />
          </div>

          {/* PATH B */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <StepCard
              num="3B" icon="🔎"
              title="Similar Products Panel"
              sub="'Is yours one of these?' — up to 5 close matches shown"
              tags={[TAG.pathB, TAG.system]} color={C.amber}
              detail="Before creating a new product record, the system surfaces up to 5 similar existing products. This catches cases where the search term didn't surface an existing match. Reviewer confirms none match — then proceeds."
            />
            <Connector color={C.amber} short />
            <StepCard
              num="4B" icon="🔗"
              title="Paste Shopee URL"
              sub="Stored as source listing. Reviewer does not name the product — proceed immediately."
              tags={[TAG.pathB, TAG.reviewer]} color={C.amber}
              detail="Reviewer pastes the Shopee product URL. Stored as source listing reference — used by the mod when setting canonical name and generating the affiliate link. Reviewer does NOT name the product. They proceed immediately to writing."
            />
            <Connector color={C.indigo} short />
            <StepCard
              num="5B" icon="📋"
              title="Draft Record Created"
              sub="Mod notified in background — 'New product needs a canonical name'"
              tags={[TAG.pathB, TAG.system]} color={C.indigo}
              detail={`Draft product record created with URL as source. Reviewer's search term used as temporary placeholder name. Review displays with an "Unverified product name" indicator scoped only to the product name field — not the review card.\n\nMod receives background notification and adds it to the naming queue. No action needed from the reviewer.`}
            />
          </div>
        </div>

        <Merge />

        {/* ── STAGE 2 ── */}
        <SectionLabel label="Stage 2 — Writing the Review" />

        <StepCard
          num={5} icon="📝"
          title="Write Experience"
          sub="Single open text field first — no sections, no boxes, just write"
          tags={[TAG.reviewer, TAG.required]} color={C.green}
          detail={`Prompt: "Tell us about your experience with this product."\n\nNo sections visible yet — prevents form paralysis. Guided sections reveal progressively as they write. This is the main review body — the most important field on the entire platform.`}
        />
        <Connector color={C.green} />
        <StepCard
          num={6} icon="⚖️"
          title="Verdict"
          sub="'If a friend asked whether to buy this, what would you tell them in 1–2 sentences?'"
          tags={[TAG.reviewer, TAG.required]} color={C.green}
          detail="Appears after the experience section is started. The conversational prompt framing produces better verdicts than a generic 'Write your verdict' label — it activates the reviewer's natural recommendation mode. 1–2 sentences only."
        />
        <Connector color={C.green} />
        <StepCard
          num={7} icon="⭐"
          title="Rating"
          sub="1–5 stars · Whole numbers only · Feeds Wilson Score ranking"
          tags={[TAG.reviewer, TAG.required]} color={C.green}
          detail="Simple tap-to-select star rating. Appears inline after verdict. Whole numbers only — half-stars add complexity without meaningfully improving the Wilson Score confidence interval ranking."
        />
        <Connector color={C.amber} />
        <StepCard
          num={8} icon="🎯"
          title="Guided Optional Sections"
          sub="Pros / Cons / This Is Not For — pre-written choice before text field opens"
          tags={[TAG.reviewer, TAG.optional]} color={C.amber}
          detail={`Each section starts with a binary choice before any text field appears:\n\n• Pros: "Anything that stood out?" → "Yes, I'll list them" / "Nothing in particular"\n• Cons: "Any downsides worth mentioning?" → "Yes, I'll explain" / "No major issues" / "Too early to say"\n• This Is Not For: "Who wouldn't you recommend this to?" → "I have thoughts" / "Not sure yet"\n\nThe choice commits the reviewer to a position before they elaborate — produces more decisive, useful content.`}
        />
        <Connector color={C.green} />
        <StepCard
          num={9} icon="✏️"
          title="Reviewer Title"
          sub="'Give your review a headline' — appears last, writes itself naturally"
          tags={[TAG.reviewer, TAG.required]} color={C.green}
          detail={`Appears as the final writing step — by now the reviewer has written everything and the headline writes itself naturally.\n\nThis is the reviewer's personal title, completely separate from the canonical product name set by mods.\n\nDisplayed as: [Product Name] — [Reviewer Title]\nExample: Anker PowerCore 10000mAh — Surprisingly good for the price`}
        />

        {/* ── STAGE 3 ── */}
        <Connector color={C.cyan} />
        <SectionLabel label="Stage 3 — Product Photo" />
        <StepCard
          num={10} icon="📷"
          title="Product Photo Upload"
          sub="Original physical product photo · Determines Verified status · Not a submission gate"
          tags={[TAG.reviewer]} color={C.cyan}
          detail={`Framed as: "Add a photo of your product — this verifies your review and unlocks earning eligibility."\n\n• With photo → Review marked VERIFIED on submission\n• Without photo → Review marked UNVERIFIED — still live, still visible, earn_eligible locked\n\nReviewer can return anytime to add a photo and upgrade to Verified status. The indicator is scoped to the photo field only — not the review card — to avoid conflating product name verification with review verification.\n\nNo stock photos. No listing reposts. Physical product only.`}
        />

        {/* ── STAGE 4 ── */}
        <Connector color={C.cyan} />
        <SectionLabel label="Stage 4 — Purchase Context (Tier 1)" />
        <StepCard
          num={11} icon="📊"
          title="Tier 1 — Purchase Context"
          sub="6 questions · Card-swipe sequence · One per screen · All tap-to-select · ~30–45 sec"
          tags={[TAG.reviewer, TAG.required]} color={C.cyan}
          detail={`Six tap-to-select cards in sequence. Feels like answering a poll, not filling a form:\n\n1. Purchase platform\n2. Product variant (color, size, configuration)\n3. Price paid in PHP — or "I don't remember"\n4. Month and year of purchase\n5. Price type — Regular / Sale / Flash sale / Bundle / Don't know\n6. Seller type — Official brand / Authorized reseller / Third-party / Don't know\n\nAll taps. No typing. Large tap targets optimized for mobile.`}
        />

        {/* ── STAGE 5 ── */}
        <Connector color={C.violet} />
        <SectionLabel label="Stage 5 — Submit" />
        <StepCard
          num={12} icon="🚀"
          title="Submit"
          sub="Review goes live immediately · earn_eligible = FALSE · Auto-queued for mod"
          tags={[TAG.reviewer, TAG.system]} color={C.violet}
          detail={`Single tap. Review is immediately publicly visible to all users.\n\nearns_eligible is FALSE regardless of photo or receipt status at this point.\n\nDuring seeding phase: review is automatically queued for mod review — no vote threshold required. Post-submission screen shows a clear explanation of what happens next so the reviewer is never left guessing.`}
        />

        {/* ── STAGE 6 ── */}
        <Connector color={C.pink} />
        <SectionLabel label="Stage 6 — Post-Submit Optional (Tier 2)" />
        <StepCard
          num={13} icon="💬"
          title="Tier 2 — Closing Card"
          sub="4 binary taps + optional receipt · Progress dots visible · Skip always available · ~15 sec"
          tags={[TAG.optional]} color={C.pink}
          detail={`Framed as: "Your review is live. Four quick questions while you're here — helps buyers trust your review more."\n\nProgress dots visible. Skip is always prominent.\n\n1. "Was the product authentic?" → Yes / No / Not sure\n2. "Was the listing accurate?" → Yes / No / Not sure\n3. "Would you buy again at this price?" → Yes / No / Depends\n4. "Did you receive this free or at a discount?" → Yes / No\n   → If yes: disclosure label displayed publicly on the review\n\nReceipt upload prompt appears here (not at submission):\n"Add your order screenshot to strengthen your verified status and speed up earning eligibility"\n— Optional. Stored internally. Never shown publicly.`}
        />

        {/* ── STAGE 7 ── */}
        <Connector color={C.orange} />
        <SectionLabel label="Stage 7 — Mod Review" />
        <StepCard
          num={14} icon="🛡️"
          title="Mod Decision Card"
          sub="Pre-screened context — who, what, why it's in queue — before opening anything"
          tags={[TAG.mod, TAG.system]} color={C.orange}
          detail={`Mod sees a decision card showing:\n\nReviewer: trust level, account age, total verified reviews, helpfulness score, report history, first review flag\nReview: completeness, photo status, receipt status, vote count, automated flags\nQueue reason (one line): "First review submission" / "New product — name needed" / "Vote threshold reached" / "Community flagged"\n\nFor new products: batch naming dashboard — URL opens in new tab, name field on the right, duplicate detection runs automatically.\n\nFor earn_eligible: one-tap approval for green (no-flag) cases. Full detail view + team escalation for edge cases. Mod notes on reviewer profiles shared across all 4 mods. Every action logged with timestamp.`}
        />

        {/* Mod outcome branch */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "12px 0 10px" }}>
          <div>
            <div style={{ width: 1, height: 14, background: C.emerald + "50", margin: "0 auto 6px" }} />
            <BranchLabel label="✓ Approved" color={C.emerald} />
          </div>
          <div>
            <div style={{ width: 1, height: 14, background: C.red + "50", margin: "0 auto 6px" }} />
            <BranchLabel label="✗ Rejected / More Info Needed" color={C.red} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          <StepCard
            icon="✅" title="earn_eligible = TRUE"
            sub="Affiliate link generated · Reviewer ID encoded · Reviewer notified"
            tags={[TAG.mod, TAG.earning]} color={C.emerald}
            detail={`Mod generates Shopee affiliate link via dashboard. Reviewer's ID encoded as sub_id. Link pasted to review record. earn_eligible set to TRUE.\n\nReviewer notified: "Your review is now earning. Every purchase made through your link earns you a commission, paid out monthly."`}
          />
          <StepCard
            icon="🔁" title="Review Stays Live"
            sub="Specific mod message sent · Reviewer can fix and resubmit for another pass"
            tags={[TAG.mod]} color={C.red}
            detail={`Review remains publicly visible. earn_eligible stays FALSE.\n\nMod sends a specific in-platform message — never vague. E.g.: "Your review photo is unclear — please upload a photo showing the product clearly. Your review remains live but is not yet earn-eligible."\n\nReviewer fixes the issue → review re-enters the queue.`}
          />
        </div>

        {/* ── STAGE 8 ── */}
        <SectionLabel label="Stage 8 — Earning" />
        <StepCard
          num={15} icon="💸"
          title="Earning Begins"
          sub="Every purchase through the review link earns a commission · Monthly payout"
          tags={[TAG.earning, TAG.system]} color={C.emerald}
          detail={`Affiliate link is live on the review. Commissions tracked via Shopee affiliate dashboard. Reconciled monthly via CSV export.\n\nRevenue split: 40% platform / 30% reviewer / 30% Honesty Fund.\n\nFraming is action-based, not promise-based:\n"Every purchase made through your review link earns you a commission."\nNot hedged. Not conditional. Clear.`}
        />

        {/* ── STAGE 9 ── */}
        <Connector color={C.slate} />
        <SectionLabel label="Stage 9 — Follow-ups (Tier 3 · Opt-in Only)" />
        <StepCard
          num={16} icon="📅"
          title="30-Day Check"
          sub="'Does this product still hold up?' — one tap · Displayed as follow-up on the review"
          tags={[TAG.optional, TAG.optin]} color={C.slate}
          detail="Sent as push or email notification 30 days after submission. One-tap response. Displayed on the review as a follow-up update. Shows buyers how the product holds up over time. Only sent to reviewers who opted in at submission."
        />
        <Connector color={C.slate} />
        <StepCard
          num={17} icon="📅"
          title="90-Day Check"
          sub="'Would you still recommend this?' — one tap · Long-term signal on the review card"
          tags={[TAG.optional, TAG.optin]} color={C.slate}
          detail="Sent as push or email notification 90 days after submission. Same one-tap format. Long-term recommendation signal displayed alongside the original review. Gives buyers confidence in extended product performance."
        />

        {/* Footer */}
        <div style={{
          textAlign: "center", marginTop: 40,
          color: C.muted, fontSize: 9,
          fontFamily: "'DM Mono', monospace",
          letterSpacing: "1px", textTransform: "uppercase",
        }}>
          Bluntly.ph · Reviewer Journey Map · Capstone 1 · BSIT 3-5 · PUP CCIS
        </div>

      </div>
    </div>
  );
}
