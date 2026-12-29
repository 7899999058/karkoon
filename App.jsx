import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Mic, Check, ChevronRight, ChevronLeft, Download, Share2, MessageCircle, Mail, Copy, X,
  Plus, Search, Scale, BarChart3, BookOpen, Sparkles, Calendar, ArrowRight, RotateCcw,
  Settings, Lock, Building2, Briefcase, Heart, User, Receipt, Layers, ArrowLeftRight, Box, Tag, Camera, Pencil, Wallet,
  Sprout, FileText, Landmark, ShieldCheck, IndianRupee, ListChecks, AlertTriangle, Trash2, ChevronDown, ScanLine, Flashlight, FlashlightOff, QrCode,
  Send, Phone, Clock, LogOut, Inbox
} from "lucide-react";
import FIREBASE_CONFIG from "./firebase-config.js";

/* ===== Brand ===== */
/* All colors resolve through CSS variables so theme templates can swap the whole palette live */
const BURGUNDY = "var(--kk-primary)", BURGUNDY_DK = "var(--kk-primary-dk)", GOLD = "var(--kk-accent)", GOLD_BRIGHT = "var(--kk-accent-bright)";
const PAPER = "var(--kk-paper)", INK = "var(--kk-ink)", TINT = "var(--kk-tint)", SOFT = "var(--kk-soft)";
const HAIR = "var(--kk-hair)", EXP = "var(--kk-exp)", INC = "var(--kk-inc)";

const THEMES = {
  classic: { name:"Classic", primary:"#800000", primaryDk:"#5C0000", accent:"#F5B700", accentBright:"#FFCB3D",
    paper:"#F6F2EF", card:"#FFFFFF", ink:"#241318", muted:"#6B5B60", muted2:"#8D7C76", muted3:"#B3A49E",
    hair:"#E9E0DC", tint:"#F4E1DF", tint2:"#EFE7E3", soft:"#FBEEEC", exp:"#C0492F", inc:"#1B7A60",
    glow:"rgba(128,0,0,.5)", chipDr:"#FBEAE5", chipCr:"#E7F1ED", warnBg:"#FCF3E1", warnFg:"#7A5616",
    infoBg:"#EAF1F5", infoFg:"#2F5D74", redFg:"#8E2A18", toggleOff:"#D6CFCA", disabled:"#CDAAA8", outer:"#EAE3DF" },
  emerald: { name:"Emerald Ledger", primary:"#115E4A", primaryDk:"#0B4638", accent:"#D99A2B", accentBright:"#EFC34B",
    paper:"#F4F6F3", card:"#FFFFFF", ink:"#14201C", muted:"#5F6F68", muted2:"#84948C", muted3:"#AEBBB4",
    hair:"#E1EAE4", tint:"#E4F0EB", tint2:"#E8EDE7", soft:"#EDF5F1", exp:"#C0492F", inc:"#1B7A60",
    glow:"rgba(17,94,74,.55)", chipDr:"#FBEAE5", chipCr:"#E3F1EB", warnBg:"#FBF3DE", warnFg:"#7A5B16",
    infoBg:"#E7F0F4", infoFg:"#2F5D74", redFg:"#8E2A18", toggleOff:"#CBD5CE", disabled:"#9CB3AB", outer:"#DFE6DF" },
  royal: { name:"Royal Blue", primary:"#1F3E8C", primaryDk:"#14295F", accent:"#E8A93B", accentBright:"#F4C664",
    paper:"#F3F5F9", card:"#FFFFFF", ink:"#161D2E", muted:"#5B6478", muted2:"#828CA1", muted3:"#AEB6C7",
    hair:"#E2E6EF", tint:"#E4E9F6", tint2:"#E8EBF2", soft:"#EEF1FA", exp:"#C0492F", inc:"#1B7A60",
    glow:"rgba(31,62,140,.5)", chipDr:"#FBEAE5", chipCr:"#E4EFF5", warnBg:"#FBF3DE", warnFg:"#7A5B16",
    infoBg:"#E7EEF8", infoFg:"#2F4C74", redFg:"#8E2A18", toggleOff:"#CBD1DE", disabled:"#9FA9C4", outer:"#E2E6EE" },
  dark: { name:"Dark", primary:"#C4453C", primaryDk:"#800000", accent:"#FFCB3D", accentBright:"#FFD966", logo:"#FBF6EF", logoAccent:"#FFCB3D",
    paper:"#1B1512", card:"#2A211D", ink:"#F1E8E2", muted:"#BCA99F", muted2:"#9C8B82", muted3:"#75655D",
    hair:"#3D2F29", tint:"#3A2422", tint2:"#332A25", soft:"#332020", exp:"#E9765B", inc:"#4FC79F",
    glow:"rgba(239,195,75,.35)", chipDr:"#42251F", chipCr:"#1F332B", warnBg:"#3A2F16", warnFg:"#E8C77A",
    infoBg:"#1E2C34", infoFg:"#8FC1DA", redFg:"#F09A86", toggleOff:"#4A3B34", disabled:"#5A403E", outer:"#0F0B0A" },
};
/* Shown in Settings -> About and sent with a Seed to Sprout request; keep in step with package.json. */
const APP_VERSION = "1.0.0";
/* Who publishes the app. Shown in Settings -> About; keep in step with privacy.html. */
const PUBLISHER = { name: "Shakku Software Solutions", place: "Ranebennur, Karnataka, India",
  email: "talktoshakku@gmail.com", privacy: "https://7899999058.github.io/karkoon/privacy.html" };

function themeVars(t) {
  return { "--kk-primary": t.primary, "--kk-primary-dk": t.primaryDk, "--kk-accent": t.accent, "--kk-accent-bright": t.accentBright,
    "--kk-paper": t.paper, "--kk-card": t.card, "--kk-ink": t.ink, "--kk-muted": t.muted, "--kk-muted2": t.muted2, "--kk-muted3": t.muted3,
    "--kk-hair": t.hair, "--kk-tint": t.tint, "--kk-tint2": t.tint2, "--kk-soft": t.soft, "--kk-exp": t.exp, "--kk-inc": t.inc,
    "--kk-glow": t.glow, "--kk-chip-dr": t.chipDr, "--kk-chip-cr": t.chipCr, "--kk-warn-bg": t.warnBg, "--kk-warn-fg": t.warnFg,
    "--kk-info-bg": t.infoBg, "--kk-info-fg": t.infoFg, "--kk-red-fg": t.redFg, "--kk-toggle-off": t.toggleOff,
    "--kk-disabled": t.disabled, "--kk-outer": t.outer,
    "--kk-logo": t.logo || t.primary, "--kk-logo-accent": t.logoAccent || t.accent };
}
const THEME_CSS = `
.kk .bg-white{background-color:var(--kk-card)!important}
.kk .bg-stone-100{background-color:var(--kk-tint2)!important}
.kk .text-stone-800{color:var(--kk-ink)!important}
.kk .text-stone-600{color:var(--kk-muted)!important}
.kk .text-stone-500{color:var(--kk-muted)!important}
.kk .text-stone-400{color:var(--kk-muted2)!important}
.kk .text-stone-300{color:var(--kk-muted3)!important}
.kk .border-stone-200{border-color:var(--kk-hair)!important}
.kk input,.kk select,.kk textarea{color:var(--kk-ink)}
.kk input::placeholder{color:var(--kk-muted3)}
.kk select option{color:#241318;background:#fff}
`;

/* ===== Tally Prime groups (all 28 defaults) ===== */
const GROUPS = {
  "Capital Account": "liability", "Reserves & Surplus": "liability", "Loans (Liability)": "liability",
  "Secured Loans": "liability", "Unsecured Loans": "liability", "Bank OD A/c": "liability",
  "Current Liabilities": "liability", "Duties & Taxes": "liability", "Provisions": "liability",
  "Sundry Creditors": "liability", "Branch / Divisions": "liability", "Suspense A/c": "liability",
  "Fixed Assets": "asset", "Investments": "asset", "Current Assets": "asset", "Bank Accounts": "asset",
  "Cash-in-Hand": "asset", "Deposits (Asset)": "asset", "Loans & Advances (Asset)": "asset",
  "Stock-in-Hand": "asset", "Sundry Debtors": "asset", "Misc. Expenses (ASSET)": "asset",
  "Sales Accounts": "income", "Direct Incomes": "income", "Indirect Incomes": "income",
  "Purchase Accounts": "expense", "Direct Expenses": "expense", "Indirect Expenses": "expense",
};
const GROUP_NAMES = Object.keys(GROUPS);
const nature = (g) => GROUPS[g] || "asset";

/* ===== Account-type config ===== */
const TYPE_CFG = {
  business:   { label: "Business",   income: "Sales",             incomeGroup: "Sales Accounts",   capital: "Capital A/c",  plTitle: "Profit & Loss" },
  profession: { label: "Profession", income: "Professional Fees", incomeGroup: "Direct Incomes",    capital: "Capital A/c",  plTitle: "Income & Expenditure" },
  ngo:        { label: "NGO / Trust", income: "Donations",        incomeGroup: "Indirect Incomes",  capital: "Corpus Fund",  plTitle: "Income & Expenditure" },
  personal:   { label: "Personal",   income: "Income",            incomeGroup: "Indirect Incomes",  capital: "Capital A/c",  plTitle: "Income & Expenses" },
};

/* ===== Helpers ===== */
const todayISO = () => new Date().toISOString().slice(0, 10);
const FY_START = "2025-04-01";
const fmt = (n) => "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");
const pad = (n) => String(n).padStart(2, "0");
const titleCase = (s) => s.trim().split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/* ===== Nature analysis: asset vs expense vs stock ===== */
const ASSET_WORDS = ["laptop","computer","desktop","printer","furniture","table","chair","machine","machinery","equipment","vehicle","car","bike","scooter","land","building","property","air conditioner","camera","generator","tools","fixture","server"];
const EXPENSE_WORDS = ["rent","salary","salaries","wages","electricity","fuel","petrol","diesel","food","tea","snacks","stationery","internet","recharge","bill","repair","maintenance","commission","interest","charges","courier","postage","printing","travel","conveyance","cleaning"];
const STOCK_WORDS = ["goods","stock","raw material","raw materials","inventory","materials","merchandise"];
function classifyHead(text, fallback) {
  const t = text.toLowerCase();
  if (STOCK_WORDS.some(w => t.includes(w))) return { head: "Purchases", group: "Purchase Accounts", nature: "Stock / Purchase" };
  const bill = EXPENSE_WORDS.find(w => t.includes(w));
  if (!bill && ASSET_WORDS.some(w => t.includes(w))) {
    const found = ASSET_WORDS.find(w => t.includes(w));
    return { head: titleCase(found), group: "Fixed Assets", nature: "Fixed Asset" };
  }
  if (bill && (!fallback || fallback === "Expenses")) return { head: titleCase(bill), group: "Indirect Expenses", nature: "Expense" };
  return { head: fallback || "Expenses", group: "Indirect Expenses", nature: "Expense" };
}


/* ===== Logic engine: completeness validation & clarification (per approved spec) ===== */
function lev(a, b) { a = a.toLowerCase(); b = b.toLowerCase(); const m = a.length, n = b.length; if (!m) return n; if (!n) return m; const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function similarity(a, b) { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; }
const fmtIN = (n) => Number(n || 0).toLocaleString("en-IN");

function postProcess(d, ledgers) {
  const banks = ledgers.filter(l => l.group === "Bank Accounts");
  // resolve generic "Bank A/c" against the user's actual banks
  d.entries = d.entries.map(e => {
    if (e.group === "Bank Accounts" && e.ledger === "Bank A/c") {
      if (banks.length === 1) return { ...e, ledger: banks[0].name };
      d.bankAmbiguous = banks.length > 1;
    }
    return e;
  });
  // receipt from an existing debtor => credit the debtor, not income
  if (d.type === "Receipt" && d.party) {
    const debtor = ledgers.find(l => l.group === "Sundry Debtors" && similarity(l.name, d.party) >= 0.85);
    if (debtor) {
      d.entries = d.entries.map(e => e.side === "cr" ? { ...e, ledger: debtor.name, group: "Sundry Debtors" } : e);
      d.party = debtor.name; d.natureLabel = "Collection from debtor";
    }
  }
  return d;
}

function validateDraft(d, ledgers) {
  const issues = [];
  const banks = ledgers.filter(l => l.group === "Bank Accounts");
  if (!d.amount || d.amount <= 0) issues.push({ id: "amount", q: "How much was it?", type: "amount" });
  else if (d.amount > 10000000 && !d.absurdOk) issues.push({ id: "absurd", q: `I heard \u20B9${fmtIN(d.amount)} \u2014 is that right?`, type: "chips", chips: ["Yes, correct", "Let me edit"] });
  if (d.source === "live" && d.partyMissing) issues.push({ id: "liveparty", q: (d.type === "Sales" ? "Who is the customer on this bill?" : "Whose bill is this?") + (d.partyGstin ? " GSTIN " + d.partyGstin : ""), type: "free" });
  if (d.noVerb) issues.push({ id: "verb", q: `Did you pay ${d.party || "them"} or receive from them?`, type: "chips", chips: ["Paid", "Received"] });
  if (d.type === "Payment" && d.headMissing) issues.push({ id: "head", q: `What was this \u20B9${fmtIN(d.amount)} to ${d.party} for?`, type: "chips", chips: ["General expense", "Against their bill (creditor)", "Loan given"], free: true });
  if (d.type === "Receipt" && d.srcMissing) issues.push({ id: "source", q: `Received \u20B9${fmtIN(d.amount)} \u2014 from whom, and for what?`, type: "free" });
  if (d.bankAmbiguous && banks.length > 1) issues.push({ id: "bank", q: "Which bank?", type: "chips", chips: banks.map(b => b.name) });
  if (d.natureLabel === "Fixed Asset" && d.amount > 0 && d.amount < 5000 && !d.smallAssetAsked) issues.push({ id: "smallasset", q: `Book ${d.entries[0].ledger} \u20B9${fmtIN(d.amount)} as an asset or an expense?`, type: "chips", chips: ["Asset", "Expense"] });
  if (d.party && !d.fuzzyResolved) {
    const exact = ledgers.find(l => l.name.toLowerCase() === d.party.toLowerCase());
    if (!exact) {
      const near = ledgers.map(l => ({ l, s: similarity(l.name, d.party) })).filter(x => x.s >= 0.85 && x.s < 1).sort((a, b) => b.s - a.s)[0];
      if (near) issues.push({ id: "fuzzy", q: `Same as \u201C${near.l.name}\u201D?`, type: "chips", chips: [`Yes \u2014 ${near.l.name}`, "No, new ledger"], ref: near.l.name });
    }
  }
  return issues;
}

function applyAnswer(draft, issue, answer, cfg) {
  const d = JSON.parse(JSON.stringify(draft));
  const setAmt = (a) => { d.amount = a; d.entries = d.entries.map(e => ({ ...e, amount: a })); };
  if (issue.id === "amount") setAmt(parseInt(String(answer).replace(/\D/g, "") || "0", 10));
  if (issue.id === "absurd") { d.absurdOk = true; if (answer === "Let me edit") d.forceReview = true; }
  if (issue.id === "verb") {
    d.noVerb = false;
    if (answer === "Received") {
      d.type = "Receipt";
      d.entries = [{ ledger: "Cash", side: "dr", amount: d.amount, group: "Cash-in-Hand" }, { ledger: d.party || cfg.income, side: "cr", amount: d.amount, group: cfg.incomeGroup }];
      d.natureLabel = "Receipt / Income"; d.modeAssumed = true;
    } else { d.type = "Payment"; }
  }
  if (issue.id === "head") {
    d.headMissing = false;
    if (answer.startsWith("Against")) { d.entries[0] = { ledger: d.party, side: "dr", amount: d.amount, group: "Sundry Creditors" }; d.natureLabel = "Creditor payment"; }
    else if (answer === "Loan given") { d.entries[0] = { ledger: d.party + " (Loan)", side: "dr", amount: d.amount, group: "Loans & Advances (Asset)" }; d.natureLabel = "Loan / advance"; }
    else if (answer === "General expense") { d.entries[0] = { ledger: "General Expenses", side: "dr", amount: d.amount, group: "Indirect Expenses" }; d.natureLabel = "Expense"; }
    else { const cls = classifyHead(String(answer).toLowerCase(), titleCase(String(answer))); d.entries[0] = { ledger: cls.head, side: "dr", amount: d.amount, group: cls.group }; d.natureLabel = cls.nature; d.narration += " \u2014 " + answer; }
  }
  if (issue.id === "source") {
    const p = parseSpeech("received " + d.amount + " from " + answer, cfg);
    d.entries = p.entries; d.party = p.party; d.srcMissing = false; d.narration += " \u2014 " + answer;
  }
  if (issue.id === "bank") { d.entries = d.entries.map(e => e.group === "Bank Accounts" ? { ...e, ledger: answer } : e); d.bankAmbiguous = false; }
  if (issue.id === "smallasset") { d.smallAssetAsked = true; if (answer === "Expense") { d.entries[0] = { ...d.entries[0], group: "Indirect Expenses" }; d.natureLabel = "Expense"; } }
  if (issue.id === "fuzzy") { d.fuzzyResolved = true; if (answer.startsWith("Yes")) { const old = d.party; const swap = (list) => list.map(e => similarity(e.ledger, old) >= 0.85 ? { ...e, ledger: issue.ref } : e); d.party = issue.ref; d.entries = swap(d.entries); if (d.origEntries) d.origEntries = swap(d.origEntries); } }
  if (issue.id === "liveparty") {
    const name = neatName(answer); const grp = d.type === "Sales" ? "Sundry Debtors" : "Sundry Creditors";
    if (name) {
      const swap = (list) => list.map(e => (e.group === grp && e.ledger === grp) ? { ...e, ledger: name } : e);
      d.entries = swap(d.entries); if (d.origEntries) d.origEntries = swap(d.origEntries);
      d.party = name; d.partyMissing = false; d.narration = [d.narration, name].filter(Boolean).join(" \u2014 ");
    }
  }
  return d;
}

/* ===== Compliance alerts engine (per approved catalogue) ===== */
function fyStartOf(dateISO) { const [y, m] = dateISO.split("-").map(Number); return (m >= 4 ? y : y - 1) + "-04-01"; }
function partyFYTotal(vouchers, party, dateISO, headRe) {
  if (!party) return 0; const fs = fyStartOf(dateISO);
  return vouchers.filter(v => v.date >= fs && v.date <= dateISO && (v.party || "").toLowerCase() === party.toLowerCase() && (!headRe || headRe.test((v.narration || "") + " " + v.entries.map(e => e.ledger).join(" ")))).reduce((s, v) => s + (v.entries[0]?.amount || 0), 0);
}
function computeAlerts(d, dateISO, ctx) {
  const A = []; const push = (sev, code, text, ref) => A.push({ sev, code, text, ref });
  const t = ((d.narration || "") + " " + d.entries.map(e => e.ledger).join(" ")).toLowerCase();
  const amt = d.amount || 0;
  const isCash = d.entries.some(e => e.group === "Cash-in-Hand");
  const isPay = ["Payment", "Purchase"].includes(d.type);
  const isRcpt = ["Receipt", "Sales"].includes(d.type);
  const biz = ["business", "profession"].includes(ctx.settings.accountType);
  const drGroup = d.entries[0]?.group;
  const transporter = /transport|freight|lorry|truck/.test(t);
  const loanWord = /loan|deposit|advance for property/.test(t);
  const fyTot = (re) => partyFYTotal(ctx.vouchers, d.party, dateISO, re) + amt;

  // Income tax
  if (isPay && isCash && biz && drGroup === "Indirect Expenses" && !transporter && amt > 10000)
    push("red", "IT-01", "Cash expense over \u20B910,000/day to one person is fully disallowable \u2014 pay by bank/UPI to claim deduction.", "u/s 36 ITA 2025 [old 40A(3)]");
  if (isPay && isCash && transporter && amt > 35000)
    push("red", "IT-02", "Cash limit for transporters is \u20B935,000/day \u2014 above this the expense is disallowable.", "u/s 36 ITA 2025 [old 40A(3)]");
  if (isRcpt && isCash && amt >= 200000)
    push("red", "IT-03", "Cash receipt of \u20B92 lakh+ (per day/transaction/event) attracts 100% penalty.", "u/s 186 ITA 2025 [old 269ST]");
  if (d.type === "Receipt" && isCash && loanWord && amt >= 20000)
    push("red", "IT-04", "Loans/deposits of \u20B920,000+ must not be accepted in cash \u2014 penalty equals the amount.", "u/s 185 ITA 2025 [old 269SS]");
  if (isPay && isCash && /loan repay|repaid|repayment/.test(t) && amt >= 20000)
    push("red", "IT-05", "Repaying a loan/deposit of \u20B920,000+ in cash attracts 100% penalty \u2014 repay through bank.", "u/s 188 ITA 2025 [old 269T]");
  if (isPay && isCash && drGroup === "Fixed Assets" && amt > 10000)
    push("red", "IT-06", "Asset paid in cash above \u20B910,000: that payment is excluded from cost \u2014 no depreciation on it.", "[old 43(1) proviso]");
  else if (drGroup === "Fixed Assets")
    push("info", "IT-07", "Capital expenditure \u2014 claim depreciation, not expense; used <180 days this year gets half-rate.", "u/s 33 ITA 2025 [old 32]");
  if (isPay && /gst payable|pf |esi|provident|professional tax|bonus|leave encashment/.test(t))
    push("amb", "IT-08", "Statutory dues are deductible only if actually paid by the ITR due date.", "u/s 37 ITA 2025 [old 43B]");
  if (isPay && d.entries.some(e => e.side === "cr" && e.group === "Sundry Creditors"))
    push("amb", "IT-09", "If the supplier is MSME-registered, pay within 45 days (15 if no agreement) or deduction shifts to year of payment.", "u/s 37 ITA 2025 [old 43B(h)]");
  if (isPay && isCash && /donation/.test(t) && amt > 2000)
    push("amb", "IT-11", "Cash donations above \u20B92,000 get no income-tax deduction \u2014 pay digitally to claim it.", "[old 80G(5D)]");

  // TDS (Section 393 master table; thresholds w.e.f. Apr 2025)
  if (biz && isPay && d.party) {
    if (/contract|job work|labour|labor/.test(t) && (amt > 30000 || fyTot(/contract|job work|labour|labor/) > 100000))
      push("amb", "TD-01", "Contractor payment \u2014 deduct TDS @1% (individual/HUF) or 2% (others) before paying.", "S.393 [old 194C]");
    if (/professional|consult|audit/.test(t) && fyTot(/professional|consult|audit/) > 50000)
      push("amb", "TD-02", "Professional fees crossing \u20B950,000/yr \u2014 deduct TDS @10%.", "S.393 [old 194J]");
    if (/commission|brokerage/.test(t) && fyTot(/commission|brokerage/) > 20000)
      push("amb", "TD-03", "Commission above \u20B920,000/yr \u2014 deduct TDS @2%.", "S.393 [old 194H]");
    if (/rent/.test(t) && fyTot(/rent/) > 600000)
      push("amb", "TD-04", "Rent above \u20B96,00,000/yr (\u20B950,000/month) \u2014 deduct TDS @10% (building) / 2% (plant).", "S.393 [old 194-I]");
    if (/interest/.test(t) && !/bank/.test(t) && fyTot(/interest/) > 10000)
      push("amb", "TD-05", "Interest paid above \u20B910,000/yr \u2014 deduct TDS @10%.", "S.393 [old 194A]");
  }

  // GST
  const reg = ctx.settings.gstRegistered;
  if (reg && isPay && /rent/.test(t) && !/residential|house|flat|home/.test(t))
    push("amb", "GS-02", "Commercial rent from an unregistered landlord attracts GST @18% under reverse charge (claim ITC).", "Notif. 09/2024-CT(R)");
  if (reg && isPay && /rent/.test(t) && /residential|house|flat|home/.test(t))
    push("amb", "GS-03", "Residential rent paid by a registered person attracts GST under reverse charge.", "Notif. 05/2022-CT(R)");
  if (reg && isPay && /freight|transport|lorry|gta/.test(t))
    push("amb", "GS-04", "Freight to a GTA may attract 5% GST under reverse charge \u2014 check consignment note.", "CGST S.9(3)");
  if (reg && isPay && /advocate|legal fee/.test(t))
    push("amb", "GS-05", "Advocate fees attract GST under reverse charge \u2014 pay in cash ledger, claim ITC.", "CGST S.9(3)");
  if (reg && isPay && d.entries.some(e => e.side === "cr" && e.group === "Sundry Creditors"))
    push("info", "GS-06", "Pay this supplier within 180 days of invoice, else ITC must be reversed with interest.", "S.16(2) \u00B7 Rule 37");
  if (reg && isPay && /food|beverage|restaurant|catering|club/.test(t))
    push("red", "GS-07", "ITC is blocked on this expense \u2014 don\u2019t claim GST credit on it.", "CGST S.17(5)");
  if ((d.type === "Sales" || d.type === "Purchase") && /goods|stock|material/.test(t) && amt > 50000)
    push("amb", "GS-09", "Goods movement above \u20B950,000 needs an e-Way Bill before transport.", "Rule 138");
  if (ctx.settings.composition && d.type === "Sales")
    push("red", "GS-10", "Composition dealer: issue a Bill of Supply and do NOT collect GST from the customer.", "CGST S.10 \u00B7 S.31(3)(c)");

  // Professional tax (Karnataka) & misc
  if (isPay && /salary|wages/.test(t) && amt > 25000)
    push("amb", "PT-01", "Deduct Karnataka PT \u20B9200/month from salaries above \u20B925,000; remit by the 20th.", "KTPTC&E Act 1976");
  if (/drawings/.test(t))
    push("info", "OT-06", "Drawings reduce capital \u2014 neither a business expense nor taxable.", "");

  const order = { red: 0, amb: 1, info: 2 };
  return A.sort((a, b) => order[a.sev] - order[b.sev]);
}

/* ===== Voice parser ===== */
const BANK_HINTS = ["bank","sbi","hdfc","icici","axis","kotak","upi","account","a/c"];
function parseAmount(t) {
  const m = t.replace(/,/g, "").match(/(\d+(\.\d+)?)\s*(k|thousand|hazaar|hajar|hazar|lakh|lac|laakh|hundred|sau|crore|karod)?/i);
  if (!m) return null;
  let n = parseFloat(m[1]); const u = (m[3] || "").toLowerCase();
  if (["k","thousand","hazaar","hajar","hazar"].includes(u)) n *= 1000;
  else if (["lakh","lac","laakh"].includes(u)) n *= 100000;
  else if (["hundred","sau"].includes(u)) n *= 100;
  else if (["crore","karod"].includes(u)) n *= 10000000;
  return Math.round(n);
}
/* Hinglish / Kannada-English normalizer: rewrites common Indian phrasing into the parser's English patterns */
function hinglishNormalize(t) {
  let x = " " + t + " ";
  const koPay = x.match(/ ([a-z][a-z ]*?) ko (?:rs\.? |rupees )?([\d,]+\s*(?:k|hazaar|hajar|lakh|lac|sau|hundred|thousand)?) ?(?:ka |ki |ke )?[a-z ]*?(diye|diya|de diya|de di|bheja|bheji|bhej diya|payment kiya|pay kiya|chukaya)/);
  if (koPay) x = " paid " + koPay[2] + " to " + koPay[1].trim() + ", " + x;   // the comma ends the party name
  const seRecv = x.match(/ ([a-z][a-z ]*?) se (?:rs\.? |rupees )?([\d,]+\s*(?:k|hazaar|hajar|lakh|lac|sau|hundred|thousand)?) ?[a-z ]*?(mile|mila|mili|aaya|aayi|aaye|wasool)/);
  if (seRecv) x = " received " + seRecv[2] + " from " + seRecv[1].trim() + ", " + x;
  x = x.replace(/ (diye|diya|de diya|de di|bheja|bheji|chukaya|bhugtan kiya|pay kiya|payment kiya|kharcha kiya|kharch kiya|kodalaagide|kotte) /g, " paid ")
       .replace(/ (mile|mila|mili|aaya|aayi|prapt hua|wasool kiya|bandide|sikkide) /g, " received ")
       .replace(/ (becha|bech diya|bikri|maaride|maaridini) /g, " sold ")
       .replace(/ (kharida|kharide|khareeda|le liya|kondukonde) /g, " bought ")
       .replace(/ (jama kiya|jama kar diya|deposit kiya) /g, " deposited ")
       .replace(/ (nikala|nikale|withdraw kiya) /g, " withdrew ")
       .replace(/ (udhaar|udhar|baaki|baki)( par| pe| me| mein)? /g, " on credit ")
       .replace(/ (nakad|rokda|naqad|cash me|cash mein|nagadu) /g, " cash ")
       .replace(/ (kiraya|kiraaya|baadige) /g, " rent ")
       .replace(/ (tankha|pagar|tankhwah|sambala) /g, " salary ")
       .replace(/ (bijli|vidyut) /g, " electricity ")
       .replace(/ (maal|samaan|saman|sarku) /g, " goods ")
       .replace(/ (majdoori|mazdoori|kooli) /g, " labour ")
       .replace(/ (chanda|daan) /g, " donation ");
  return x.trim();
}

function parseSpeech(raw, cfg) {
  const t = hinglishNormalize((raw || "").toLowerCase());
  const amount = parseAmount(t) || 0;
  const usesBank = BANK_HINTS.some(h => t.includes(h));
  const namedBank = /sbi|hdfc|icici|axis|kotak/.test(t);
  const bankName = /sbi/.test(t) ? "SBI Bank A/c" : (usesBank ? "Bank A/c" : null);
  const cashOrBank = usesBank ? (bankName || "Bank A/c") : "Cash";
  const cbGroup = usesBank ? "Bank Accounts" : "Cash-in-Hand";
  const onCredit = /(on credit|udhaar|udhar|baaki|baki|credit se)/.test(t);
  const saysCash = /cash/.test(t);
  // A party name ends at the next joining word, so "from gupta by bank" gives Gupta, not "Gupta By Bank".
  const fromM = t.match(/\bfrom ([a-z0-9& ]+?)(?: for | as | by | via | through | in | on |,|$)/);
  const toM = t.match(/\bto ([a-z0-9& ]+?)(?: for | as | by | via | through | in | on |,|$)/);
  const forM = t.match(/(?:for|as) ([a-z0-9& ]+)$/);
  const hasVerb = /(paid|pay |spent|bought|purchase|gave|received|got |receipt|donation|grant|sold|sales|sale |deposit|withdraw|withdrew|adjust)/.test(t);
  let type = "Payment", entries = [], party = "", narration = raw.trim(), natureLabel = "";
  let headMissing = false, srcMissing = false;

  if (/(received|got |receipt|donation|grant)/.test(t)) {
    type = "Receipt"; party = fromM ? titleCase(fromM[1]) : "";
    const hasHeadWord = /consult|fee|service|donation|grant|rent|interest|commission/.test(t);
    const head = /consult|fee|service/.test(t) ? cfg.income : (/(donation|grant)/.test(t) ? "Donations" : (party || cfg.income));
    if (!party && !hasHeadWord) srcMissing = true;
    entries = [{ ledger: cashOrBank, side: "dr", amount, group: cbGroup }, { ledger: head, side: "cr", amount, group: cfg.incomeGroup }];
    natureLabel = "Receipt / Income";
  } else if (/(cash sale|sales|sold|sale )/.test(t)) {
    type = "Sales"; party = toM ? titleCase(toM[1]) : "";
    const drL = (onCredit && party) ? { ledger: party, side: "dr", amount, group: "Sundry Debtors" } : { ledger: cashOrBank, side: "dr", amount, group: cbGroup };
    entries = [drL, { ledger: "Sales", side: "cr", amount, group: "Sales Accounts" }];
    natureLabel = onCredit ? "Credit sale" : "Sales";
  } else if (/(deposit|withdraw|withdrew)/.test(t)) {
    type = "Contra";
    entries = /deposit/.test(t)
      ? [{ ledger: bankName || "Bank A/c", side: "dr", amount, group: "Bank Accounts" }, { ledger: "Cash", side: "cr", amount, group: "Cash-in-Hand" }]
      : [{ ledger: "Cash", side: "dr", amount, group: "Cash-in-Hand" }, { ledger: bankName || "Bank A/c", side: "cr", amount, group: "Bank Accounts" }];
    natureLabel = "Contra (cash to/from bank)";
  } else {
    type = "Payment"; party = toM ? titleCase(toM[1]) : "";
    const stockWords = STOCK_WORDS.some(w => t.includes(w));
    const cls = classifyHead(t, forM ? titleCase(forM[1]) : (party || "Expenses"));
    if (party && !forM && cls.nature === "Expense" && !EXPENSE_WORDS.some(w => t.includes(w)) && !stockWords) headMissing = true;
    const crL = (onCredit && party) ? { ledger: party, side: "cr", amount, group: "Sundry Creditors" } : { ledger: cashOrBank, side: "cr", amount, group: cbGroup };
    entries = [{ ledger: cls.head, side: "dr", amount, group: cls.group }, crL];
    natureLabel = (stockWords && onCredit) ? "Credit purchase" : cls.nature;
    if (stockWords) type = "Purchase";
  }
  return { type, entries, party, narration, amount, natureLabel,
    noVerb: !hasVerb && amount > 0, headMissing, srcMissing,
    genericBank: usesBank && !namedBank, usesBank,
    modeAssumed: !usesBank && !saysCash && !onCredit && (type === "Payment" || type === "Receipt") };
}

/* ===== Document scan (vision) → voucher ===== */
async function scanDocument(dataUrl, mediaType, cfg, apiKey) {
  const base64 = dataUrl.split(",")[1];
  const prompt = `You are an accounting assistant for India. This image is a financial document — an invoice, receipt, payment voucher, cheque, or other document. Extract its details and reply with ONLY a JSON object (no prose, no markdown fences). Schema:
{"docType":"invoice|receipt|voucher|cheque|document|unknown","direction":"payment|receipt|purchase|sales|unknown","amount":<number: grand total in rupees, plain digits>,"party":"<vendor/payee/drawer name>","date":"YYYY-MM-DD","gst":<number or 0>,"gstin":"<string or empty>","description":"<short: what it is for>","paymentMode":"cash|bank|upi|cheque|credit|unknown","chequeNo":"<string or empty>","bank":"<bank name or empty>"}
Rules: amount = grand total, no commas or ₹. A supplier's tax invoice billed TO the reader => direction "purchase". A cheque => docType "cheque", paymentMode "cheque". Give date as YYYY-MM-DD. If unreadable, docType "unknown" and amount 0.`;
  const headers = { "Content-Type": "application/json" };
  if (apiKey) { headers["x-api-key"] = apiKey; headers["anthropic-version"] = "2023-06-01"; headers["anthropic-dangerous-direct-browser-access"] = "true"; }
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers,
    body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mediaType, data: base64 } }, { type: "text", text: prompt }] }] }),
  });
  const json = await res.json();
  const text = (json.content || []).filter(b => b.type === "text").map(b => b.text).join("").trim();
  const data = JSON.parse(text.replace(/```json|```/g, "").trim());
  return docToDraft(data, cfg, dataUrl);
}
function docToDraft(data, cfg, image) {
  const amount = Math.round(Number(data.amount) || 0);
  const party = (data.party || "").trim();
  const mode = (data.paymentMode || "unknown").toLowerCase();
  const dir = (data.direction || "").toLowerCase();
  const docType = (data.docType || "document").toLowerCase();
  const docLabel = docType.charAt(0).toUpperCase() + docType.slice(1);
  const desc = (data.description || "").trim();
  const cbLedger = mode === "cash" ? "Cash" : (data.bank && mode !== "upi" ? data.bank : "Bank A/c");
  const cbGroup = mode === "cash" ? "Cash-in-Hand" : "Bank Accounts";
  let type = "Payment", entries = [], natureLabel = "";
  const isIncome = dir === "receipt" || dir === "sales";
  if (docType === "cheque" || mode === "cheque") {
    const cls = classifyHead(desc || party, party || "Expenses");
    entries = [{ ledger: cls.head, side: "dr", amount, group: cls.group }, { ledger: data.bank || "Bank A/c", side: "cr", amount, group: "Bank Accounts" }];
    natureLabel = "Cheque payment";
  } else if (isIncome) {
    type = (docType === "invoice" && dir === "sales") ? "Sales" : "Receipt";
    const inLedger = dir === "sales" ? "Sales" : (party || cfg.income);
    const inGroup = dir === "sales" ? "Sales Accounts" : cfg.incomeGroup;
    const drLedger = mode === "credit" ? (party || "Sundry Debtors") : cbLedger;
    const drGroup = mode === "credit" ? "Sundry Debtors" : cbGroup;
    entries = [{ ledger: drLedger, side: "dr", amount, group: drGroup }, { ledger: inLedger, side: "cr", amount, group: inGroup }];
    natureLabel = dir === "sales" ? "Sales" : "Receipt / Income";
  } else {
    const cls = classifyHead(desc || party, party || "Expenses");
    const crLedger = mode === "credit" ? (party || "Sundry Creditors") : cbLedger;
    const crGroup = mode === "credit" ? "Sundry Creditors" : cbGroup;
    entries = [{ ledger: cls.head, side: "dr", amount, group: cls.group }, { ledger: crLedger, side: "cr", amount, group: crGroup }];
    natureLabel = cls.nature;
  }
  const narration = [docLabel, party].filter(Boolean).join(" — ") + (desc ? `: ${desc}` : "") + (data.chequeNo ? ` (Cheque ${data.chequeNo})` : "") + (data.gst ? ` incl. GST ₹${Math.round(data.gst)}` : "");
  const date = data.date && /^\d{4}-\d{2}-\d{2}$/.test(data.date) ? data.date : null;
  return { type, entries, party, narration, amount, natureLabel, source: "photo", image, docLabel, date };
}

/* ===== Live scan: read a bill from the camera view, on the device (spec 4.6). No photo is kept and nothing is sent. ===== */
const GSTIN_CP = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function gstinCheckChar(g14) {
  let sum = 0;
  for (let i = 0; i < 14; i++) { const p = GSTIN_CP.indexOf(g14[i]) * (i % 2 === 0 ? 1 : 2); sum += Math.floor(p / 36) + (p % 36); }
  return GSTIN_CP[(36 - (sum % 36)) % 36];
}
function gstinValid(g) { return /^\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/.test(g || "") && gstinCheckChar(g.slice(0, 14)) === g[14]; }
/* A text reader confuses O/0, I/1, S/5, B/8, Z/2, G/6. Fix them by position, then accept only a check-valid GSTIN. */
const OCR_TO_DIGIT = { O: "0", Q: "0", D: "0", I: "1", L: "1", S: "5", B: "8", Z: "2", G: "6", T: "7" };
const OCR_TO_LETTER = { "0": "O", "1": "I", "5": "S", "8": "B", "2": "Z", "6": "G" };
function gstinRepair(raw) {
  const s = String(raw || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
  if (s.length !== 15) return "";
  if (gstinValid(s)) return s;
  const c = s.split("");
  [0, 1, 7, 8, 9, 10].forEach(i => { if (OCR_TO_DIGIT[c[i]]) c[i] = OCR_TO_DIGIT[c[i]]; });
  [2, 3, 4, 5, 6, 11].forEach(i => { if (OCR_TO_LETTER[c[i]]) c[i] = OCR_TO_LETTER[c[i]]; });
  if (c[13] === "2" || c[13] === "7") c[13] = "Z";
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z$/.test(c.slice(0, 14).join(""))) return "";
  const want = gstinCheckChar(c.slice(0, 14).join(""));
  if (c[14] !== want && (OCR_TO_DIGIT[c[14]] === want || OCR_TO_LETTER[c[14]] === want)) c[14] = want;
  const fixed = c.join("");
  return gstinValid(fixed) ? fixed : "";
}
function findGstins(text) {
  const up = String(text || "").toUpperCase(); const out = [];
  const add = (cand) => { const g = gstinRepair(cand); if (g && !out.includes(g)) out.push(g); };
  (up.match(/\b[0-9A-Z]{15}\b/g) || []).forEach(add);
  const re = /GST(?:IN)?(?:\s*\/\s*UIN)?(?:\s*(?:NO|NUMBER))?\s*[.:\-]*\s*((?:[0-9A-Z]\s?){15})/g; let m;
  while ((m = re.exec(up))) add(m[1]);
  return out;
}

/* e-invoice QR: a signed token whose middle part carries the invoice particulars. Read, not verified. */
function b64urlText(s) {
  const b = String(s).replace(/-/g, "+").replace(/_/g, "/"); const pad = b + "===".slice((b.length + 3) % 4);
  const bin = typeof atob === "function" ? atob(pad) : Buffer.from(pad, "base64").toString("binary");
  try { return decodeURIComponent(bin.split("").map(ch => "%" + ("00" + ch.charCodeAt(0).toString(16)).slice(-2)).join("")); } catch (e) { return bin; }
}
function parseEInvoiceQR(raw) {
  const parts = String(raw || "").trim().split(".");
  if (parts.length !== 3 || parts[1].length < 40) return null;
  let o; try { o = JSON.parse(b64urlText(parts[1])); } catch (e) { return null; }
  let d = o && o.data; if (typeof d === "string") { try { d = JSON.parse(d); } catch (e) { return null; } }
  if (!d || typeof d !== "object" || !d.SellerGstin || !d.DocNo) return null;
  const total = Number(d.TotInvVal);
  return { sellerGstin: String(d.SellerGstin).toUpperCase().trim(), buyerGstin: String(d.BuyerGstin || "").toUpperCase().trim(),
    billNo: String(d.DocNo).trim(), docType: String(d.DocTyp || "INV").toUpperCase(), date: parseBillDate(String(d.DocDt || ""), null),
    total: isFinite(total) && total > 0 ? total : 0, irn: String(d.Irn || "") };
}

/* Dates as printed on Indian bills: day first. Kept only between three years back and tomorrow (when today is given). */
const BILL_MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
function isoIfValid(y, m, d, today) {
  y = Number(y); m = Number(m); d = Number(d);
  if (y < 100) y += 2000;
  if (!(y >= 2000 && y <= 2099 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return "";
  const dt = new Date(Date.UTC(y, m - 1, d)); if (dt.getUTCMonth() !== m - 1) return "";
  const iso = dt.toISOString().slice(0, 10);
  if (today) {
    const t = new Date(today + "T00:00:00Z").getTime(), x = dt.getTime(), day = 86400000;
    if (x > t + day || x < t - 3 * 366 * day) return "";
  }
  return iso;
}
function findBillDates(text, today) {
  const out = []; const s = String(text || ""); let m;
  const r1 = /(?<!\d)(\d{1,2})\s?[\/\-.]\s?(\d{1,2})\s?[\/\-.]\s?(\d{4}|\d{2})(?!\d)/g;
  while ((m = r1.exec(s))) { const iso = isoIfValid(m[3], m[2], m[1], today); if (iso) out.push({ iso, i: m.index }); }
  const r2 = /(?<!\d)(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})(?!\d)/g;
  while ((m = r2.exec(s))) { const iso = isoIfValid(m[1], m[2], m[3], today); if (iso) out.push({ iso, i: m.index }); }
  const r3 = /(?<!\d)(\d{1,2})(?:st|nd|rd|th)?[\s\-\/.,]{0,3}([A-Za-z]{3,9})[\s\-\/.,']{0,3}(\d{4}|\d{2})(?!\d)/g;
  while ((m = r3.exec(s))) { const mo = BILL_MONTHS[m[2].toLowerCase().slice(0, m[2].toLowerCase().startsWith("sept") ? 4 : 3)]; if (mo) { const iso = isoIfValid(m[3], mo, m[1], today); if (iso) out.push({ iso, i: m.index }); } }
  const r4 = /\b([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})\b/g;
  while ((m = r4.exec(s))) { const mo = BILL_MONTHS[m[1].toLowerCase().slice(0, 3)]; if (mo) { const iso = isoIfValid(m[3], mo, m[2], today); if (iso) out.push({ iso, i: m.index }); } }
  return out.sort((a, b) => a.i - b.i);
}
function parseBillDate(s, today) { const d = findBillDates(s, today)[0]; return d ? d.iso : ""; }

/* Text reader output → visual rows. The reader returns each cell of a row as a separate line; lines on one height are joined left to right. */
function ocrRows(res) {
  const lines = [];
  ((res && res.blocks) || []).forEach(b => ((b && b.lines) || []).forEach(l => {
    const t = String((l && l.text) || "").trim(); if (!t) return; const bb = l.boundingBox;
    if (bb && isFinite(bb.top) && isFinite(bb.bottom)) lines.push({ t, x: Number(bb.left) || 0, y: Number(bb.top), h: Math.max(1, bb.bottom - bb.top) });
    else lines.push({ t, x: 0, y: null, h: 0 });
  }));
  if (!lines.length || lines.some(l => l.y === null))
    return String((res && res.text) || "").split(/\r?\n/).map(s => tidyNumbers(s.trim())).filter(Boolean).map((t, i) => ({ text: t, cells: [t], h: 0, y: i }));
  lines.sort((a, b) => (a.y + a.h / 2) - (b.y + b.h / 2));
  const rows = [];
  lines.forEach(l => {
    const cy = l.y + l.h / 2; let row = null;
    for (let i = rows.length - 1; i >= 0 && i >= rows.length - 4; i--) { const r = rows[i]; if (Math.abs(cy - r.cy) <= 0.5 * Math.min(l.h, r.h)) { row = r; break; } }
    if (!row) { row = { items: [], cy, h: l.h, y: l.y }; rows.push(row); }
    row.items.push(l); row.cy = row.items.reduce((s, it) => s + it.y + it.h / 2, 0) / row.items.length; row.h = Math.max(row.h, l.h); row.y = Math.min(row.y, l.y);
  });
  return rows.sort((a, b) => a.y - b.y).map(r => { const cells = r.items.sort((a, b) => a.x - b.x).map(it => tidyNumbers(it.t)); return { text: cells.join("  "), cells, h: r.h, y: r.y }; });
}

/* Numbers on a row that can be rupee amounts. Percentages, dates, codes and number-letter mixes are left out. */
function tidyNumbers(t) {
  return String(t || "").replace(/(?<=\d)[Oo](?=[\d,.])/g, "0").replace(/(\d)\s*,\s*(\d)/g, "$1,$2").replace(/(\d)\s*\.\s*(\d{2})(?!\d)/g, "$1.$2");
}
function rowAmounts(text, from) {
  const s = tidyNumbers(text); const out = []; const re = /\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?/g; let m;
  while ((m = re.exec(s))) {
    const i = m.index, end = i + m[0].length; if (from && i < from) continue;
    const before = s.slice(Math.max(0, i - 4), i).toLowerCase(), after = s.slice(end, end + 3);
    if (!(i === 0 || /[\s:=(\u20B9]$/.test(before) || /(rs\.?|inr)$/.test(before))) continue;
    if (/^\s?%/.test(after)) continue;
    if (/^[\/\-.]\d/.test(after) || /^[A-Za-z]/.test(after) || /^,\d/.test(after)) continue;
    const v = Number(m[0].replace(/,/g, "")); if (!isFinite(v)) continue;
    if (/^\d{7,}$/.test(m[0])) continue;
    out.push({ v, i });
  }
  return out;
}
const TOTAL_P1 = /grand\s*total|net\s*(?:amount|amt|payable|total|value)|(?:amount|total|net)\s*payable|payable\s*amount|invoice\s*(?:value|total|amount|amt)|bill\s*(?:amount|amt|total|value)|total\s*(?:amount|amt)|total\s*invoice\s*value|total\s*value|amount\s*due|balance\s*due|final\s*amount|round(?:ed)?\s*(?:off\s*)?total/i;
const TOTAL_P2 = /\btotal\b/i;
const TOTAL_NOT = /in\s*words|taxable|before\s*tax|sub\s*-?\s*total|excl|total\s*(?:qty|quantity|tax|cgst|sgst|igst|gst|items?|pcs|nos|discount|savings?|weight)|tax\s*amount/i;
const wordy = (t) => /[A-Za-z]{3,}/.test(String(t).replace(/\b(?:rs|inr|only|nos|pcs)\b\.?/gi, ""));
/* The figure that belongs to a label: after the label in its own cell, else in the number cells to its right. */
function labelAmount(row, re, not, stopAtWords) {
  for (let c = 0; c < row.cells.length; c++) {
    const t = row.cells[c]; const m = re.exec(t); if (!m || (not && not.test(t))) continue;
    let nums = rowAmounts(t, m.index + m[0].length);
    if (!nums.length) for (let k = c + 1; k < row.cells.length; k++) {
      const u = row.cells[k];
      if (wordy(u)) { if (stopAtWords || TOTAL_P2.test(u) || /in\s*words|gst\b/i.test(u)) break; continue; }
      nums = nums.concat(rowAmounts(u));
    }
    if (nums.length) return { v: nums[nums.length - 1].v, cell: c };
    return { v: 0, cell: c };
  }
  return null;
}
function pickTotal(rows) {
  const take = (i, re) => {
    const hit = labelAmount(rows[i], re, TOTAL_NOT, false); if (!hit) return 0;
    if (hit.v) return hit.v;
    const nx = rows[i + 1]; if (rows[i].cells.length === 1 && nx && !wordy(nx.text)) { const n = rowAmounts(nx.text); return n.length ? n[n.length - 1].v : 0; }
    return 0;
  };
  let best = 0;
  rows.forEach((r, i) => { const v = take(i, TOTAL_P1); if (v > best) best = v; });
  if (!best) rows.forEach((r, i) => { const v = take(i, TOTAL_P2); if (v > best) best = v; });
  if (!best) rows.forEach(r => r.cells.forEach(t => { if (TOTAL_NOT.test(t)) return; const m = /\u20B9|\brs\b\.?|\binr\b|rupees/i.exec(t); if (!m) return; const n = rowAmounts(t, m.index); if (n.length && n[n.length - 1].v > best) best = n[n.length - 1].v; }));
  return best > 0 && best < 100000000 ? best : 0;
}
function pickTax(rows, labelRe) {
  let sum = 0, totalRow = 0, hits = 0;
  rows.forEach(r => {
    const hit = labelAmount(r, labelRe, /in\s*words/i, true); if (!hit || !hit.v) return;
    hits++; if (/total/i.test(r.cells[hit.cell])) totalRow = Math.max(totalRow, hit.v); else sum += hit.v;
  });
  return hits ? (totalRow || sum) : 0;
}
const BILLNO_SKIP = /e\s*-?\s*way|eway|\back\b|acknowledg|\birn\b|order|\bp\.?o\.?\b|\blr\b|vehicle|challan|\bhsn\b|\bsac\b|\bpan\b|phone|mobile|\bcin\b|fssai|licen[cs]e|a\/c|account/i;
function pickBillNo(rows) {
  const labels = [/(?:tax\s*)?(?:invoice|inv)\.?\s*(?:no|num|number|#)\b\.?/i, /bill\.?\s*(?:no|num|number|#)\b\.?/i, /(?:receipt|voucher|memo|doc(?:ument)?|ref(?:erence)?)\.?\s*(?:no|num|number|#)\b\.?/i, /(?:invoice|bill)\s*#/i];
  for (const re of labels) for (let i = 0; i < rows.length; i++) {
    const t = rows[i].text; const m = re.exec(t); if (!m || BILLNO_SKIP.test(t.slice(Math.max(0, m.index - 14), m.index + m[0].length))) continue;
    const pick = (s) => { const v = /^[\s.:\-#]*((?:[A-Za-z]{0,6}[\/\-]?)?[A-Za-z0-9][A-Za-z0-9\/\-_.]{0,19})/.exec(s); if (!v) return ""; const tok = v[1].replace(/[.\-\/_]+$/, ""); return /\d/.test(tok) && !findBillDates(tok, null).length && !/^(date|dated|dt)$/i.test(tok) ? tok : ""; };
    let tok = pick(t.slice(m.index + m[0].length).replace(/^\s*(?:&|and|\/)\s*date\s*/i, ""));
    if (!tok && rows[i + 1]) tok = pick(rows[i + 1].text);
    if (tok) return tok.toUpperCase();
  }
  return "";
}
function pickBillDate(rows, today) {
  const skip = /due|deliver|order|\bp\.?o\b|\back\b|e\s*-?\s*way|eway|\blr\b|challan|valid|expir|\bexp\b|\bmfg\b|supply|print|dispatch|despatch/i;
  for (const r of rows) { const m = /\b(?:date|dated|dt)\b/i.exec(r.text); if (!m || skip.test(r.text.slice(Math.max(0, m.index - 14), m.index))) continue; const d = findBillDates(r.text.slice(m.index), today)[0]; if (d) return d.iso; }
  for (const r of rows) { if (skip.test(r.text)) continue; const d = findBillDates(r.text, today)[0]; if (d) return d.iso; }
  return "";
}
const NAME_NOT = /^(?:tax\s*)?invoice$|bill\s*of\s*supply|cash\s*(?:memo|bill)|credit\s*(?:memo|bill|note)|debit\s*note|retail\s*invoice|estimate|quotation|proforma|^receipt$|original|duplicate|triplicate|for\s*(?:recipient|buyer|transporter|supplier)|subject\s*to|jurisdiction|gstin|gst\s*(?:no|in)|phone|\bmob\b|mobile|\btel\b|e-?mail|www\.|http|@|state\s*(?:code|name|:)|\bpan\b|\bcin\b|fssai|page\s*\d|e-?invoice|\birn\b|\back\b|invoice\s*(?:no|date)|bill\s*(?:no|to)|\bdate\b|\bdated\b|description|particulars|\bhsn\b|\bqty\b|amount|total/i;
function neatName(s) {
  return String(s || "").replace(/^\s*(?:m\s*\/\s*s|messrs)\.?\s*/i, "").replace(/[|*_~`<>]+/g, " ").replace(/\s+/g, " ").replace(/^[\s,.:;\-]+|[\s,.:;\-]+$/g, "").slice(0, 60);
}
function nameLike(t) { const s = neatName(t); return s.length >= 3 && s.length <= 60 && (s.match(/[A-Za-z]/g) || []).length >= 3 && !/\d{4,}/.test(s) && !NAME_NOT.test(s) && !findBillDates(s, null).length; }
const alnumKey = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
function pickParty(rows, ledgers, dir) {
  const wantGroup = dir === "sales" ? "Sundry Debtors" : "Sundry Creditors";
  const flat = alnumKey(rows.map(r => r.text).join(" "));
  const known = (ledgers || []).filter(l => l.group === wantGroup && alnumKey(l.name).length >= 4 && flat.includes(alnumKey(l.name))).sort((a, b) => b.name.length - a.name.length)[0];
  if (known) return { name: known.name, strong: true };
  if (dir === "sales") {
    for (let i = 0; i < rows.length; i++) {
      const m = /^(?:bill(?:ed)?\s*to|buyer|customer|consignee|sold\s*to|party(?:\s*name)?|m\s*\/\s*s)\b[\s.:\-]*(.*)$/i.exec(rows[i].text); if (!m) continue;
      const same = m[1].split("  ")[0]; if (nameLike(same)) return { name: neatName(same), strong: false };
      if (rows[i + 1] && nameLike(rows[i + 1].cells[0])) return { name: neatName(rows[i + 1].cells[0]), strong: false };
    }
    return { name: "", strong: false };
  }
  for (let i = rows.length - 1; i >= 0; i--) {
    const m = /^(?:for|for\s*:)\s+(.{3,60})$/i.exec(rows[i].cells[rows[i].cells.length - 1]);
    if (!m || /^and\b|^on\s*behalf|^office|^any\b|^the\b|^your\b|^more\b|^terms|^details|^quer|^support|^feedback|^complaint|^customer|^further|^all\b|^online|^free\b|^home\b|^best\b/i.test(m[1]) || !nameLike(m[1])) continue;
    const near = rows.slice(Math.max(0, i - 2), i + 9).some(r => /authori[sz]ed|signatory|signature|proprietor|partner\b|manager/i.test(r.text));
    if (near) return { name: neatName(m[1]), strong: false };
  }
  let best = null;
  rows.slice(0, 7).forEach((r, i) => { const first = r.cells[0]; if (!nameLike(first)) return; if (!best || r.h > best.h * 1.15) best = { h: r.h || 1, name: neatName(first), i }; });
  return { name: best ? best.name : "", strong: false };
}
/* One camera frame → what could be read from it. */
function extractBillFields(res, opts) {
  const o = opts || {}; const rows = ocrRows(res); const text = rows.map(r => r.text).join("\n");
  const total = pickTotal(rows);
  let cgst = pickTax(rows, /\bc\.?\s?gst\b|central\s*tax/i), sgst = pickTax(rows, /\b(?:s|ut)\.?\s?gst\b|state\s*tax|ut\s*tax/i), igst = pickTax(rows, /\bi\.?\s?gst\b|integrated\s*tax/i);
  if ((cgst || sgst) && Math.abs(cgst - sgst) > 1) { cgst = 0; sgst = 0; }
  if (cgst && igst) igst = 0;
  const tax = cgst + sgst + igst;
  if (tax && (!total || tax >= total || tax > total * 0.22 + 2)) { cgst = 0; sgst = 0; igst = 0; }
  const p = pickParty(rows, o.ledgers, o.dir);
  return { gstins: findGstins(text), billNo: pickBillNo(rows), date: pickBillDate(rows, o.today || null), total, cgst, sgst, igst, party: p.name, partyStrong: p.strong };
}

/* Agreement across frames: a value read from text counts once two frames give it. */
function liveNew() { return { frames: 0, v: { billNo: {}, date: {}, total: {}, tax: {}, party: {} }, partyShow: {}, strongParty: "", gstin: {}, qr: null, qrAt: 0 }; }
function liveAdd(st, f, now) {
  st.frames++;
  const vote = (k, val) => { if (val) st.v[k][val] = (st.v[k][val] || 0) + 1; };
  vote("billNo", f.billNo); vote("date", f.date); if (f.total) vote("total", String(f.total));
  if (f.total && (f.cgst || f.sgst || f.igst)) vote("tax", [f.total, f.cgst, f.sgst, f.igst].join("|"));
  if (f.party) { const k = alnumKey(f.party); vote("party", k); if (!st.partyShow[k]) st.partyShow[k] = f.party; if (f.partyStrong) st.strongParty = f.party; }
  (f.gstins || []).forEach((g, i) => { const e = st.gstin[g] || (st.gstin[g] = { n: 0, pos: 0 }); e.pos = (e.pos * e.n + i) / (e.n + 1); e.n++; });
  return st;
}
function liveAddQr(st, raw, now) { const q = parseEInvoiceQR(raw); if (q && !st.qr) { st.qr = q; st.qrAt = now || Date.now(); } return !!q; }
function liveBest(st, dir, ledgers, now) {
  const top = (k) => { const e = Object.entries(st.v[k]).sort((a, b) => b[1] - a[1])[0]; return e ? { val: e[0], n: e[1] } : { val: "", n: 0 }; };
  const settled = (x) => x.n >= 2 ? x.val : "";
  const b = { via: st.qr ? "qr" : "text", dir, billNo: settled(top("billNo")), date: settled(top("date")), total: Number(settled(top("total"))) || 0, cgst: 0, sgst: 0, igst: 0, party: "", partyGstin: "", sellerGstin: "", buyerGstin: "" };
  const tx = settled(top("tax"));
  const gs = Object.entries(st.gstin).sort((a, b2) => a[1].pos - b2[1].pos || b2[1].n - a[1].n).map(e => e[0]);
  b.sellerGstin = gs[0] || ""; b.buyerGstin = gs[1] || "";
  if (st.qr) { const q = st.qr; b.billNo = q.billNo; if (q.date) b.date = q.date; if (q.total) b.total = q.total; b.sellerGstin = q.sellerGstin; b.buyerGstin = q.buyerGstin; b.docType = q.docType; }
  if (tx) { const p = tx.split("|").map(Number); if (Math.abs(p[0] - b.total) <= 1) { b.cgst = p[1]; b.sgst = p[2]; b.igst = p[3]; } }
  b.partyGstin = dir === "sales" ? b.buyerGstin : b.sellerGstin;
  const all = [b.sellerGstin, b.buyerGstin, ...gs].filter(Boolean);
  const byG = (ledgers || []).find(l => l.gstin && (l.gstin === b.partyGstin || (!st.qr && all.includes(l.gstin) && l.group === (dir === "sales" ? "Sundry Debtors" : "Sundry Creditors"))));
  const pv = top("party");
  if (byG) { b.party = byG.name; b.partyGstin = byG.gstin; b.partyKnown = true; }
  else if (st.strongParty) { b.party = st.strongParty; b.partyKnown = true; }
  else if (pv.n >= 2) b.party = st.partyShow[pv.val] || "";
  b.seen = !!(b.billNo || b.date || b.total || b.party || b.partyGstin);
  b.ready = st.qr ? (!!b.party || (now || Date.now()) - st.qrAt >= 3000) : !!(b.total && (b.date || b.billNo) && (b.party || b.partyGstin));
  return b;
}

/* GST as printed on the bill, in whole rupees: tax = round(CGST + SGST) + round(IGST); CGST = floor(half), SGST = the rest (as in 3.4);
   base = amount − tax. Falls back to a two-line voucher when the figures cannot be right. */
function gstBillSplit(d, t) {
  const orig = d.origEntries || d.entries.filter(e => !/^(Output|Input) (CGST|SGST|IGST)$/.test(e.ledger));
  const money = orig.find(e => ["Cash-in-Hand", "Bank Accounts", "Sundry Debtors", "Sundry Creditors"].includes(e.group)) || orig[d.type === "Sales" ? 0 : 1];
  const baseLine = orig.find(e => e !== money) || orig[d.type === "Sales" ? 1 : 0];
  const total = d.amount; const cs = Math.round(((t && t.cgst) || 0) + ((t && t.sgst) || 0)); const c = Math.floor(cs / 2), s = cs - c, g = Math.round((t && t.igst) || 0); const tax = cs + g;
  if (!tax || tax >= total) return { entries: [{ ...money, amount: total }, { ...baseLine, amount: total }].sort((a, b) => a.side === "dr" ? -1 : 1), origEntries: orig, gstRate: 0, gstIgst: false, gstFromBill: false };
  const pre = d.type === "Sales" ? "Output" : "Input"; const side = d.type === "Sales" ? "cr" : "dr";
  const taxLines = [["CGST", c], ["SGST", s], ["IGST", g]].filter(x => x[1] > 0).map(x => ({ ledger: pre + " " + x[0], side, amount: x[1], group: "Duties & Taxes" }));
  const entries = d.type === "Sales"
    ? [{ ...money, side: "dr", amount: total }, { ...baseLine, side: "cr", amount: total - tax }, ...taxLines]
    : [{ ...baseLine, side: "dr", amount: total - tax }, ...taxLines, { ...money, side: "cr", amount: total }];
  return { entries, origEntries: orig, gstRate: 0, gstIgst: g > 0 && !c, gstFromBill: true };
}
/* What live scan read → a voucher draft. Bill received = Purchase on credit; bill issued = Sales on credit. */
function liveToDraft(f, ledgers, vouchers, settings) {
  const sales = f.dir === "sales"; const amount = Math.round(Number(f.total) || 0);
  const partyGroup = sales ? "Sundry Debtors" : "Sundry Creditors";
  const byG = f.partyGstin ? (ledgers || []).find(l => l.gstin === f.partyGstin) : null;
  const party = byG ? byG.name : neatName(f.party);
  const partyLedger = party || partyGroup;
  let head = sales ? { ledger: "Sales", group: "Sales Accounts" } : { ledger: "Purchases", group: "Purchase Accounts" };
  if (party) {
    const prev = (vouchers || []).find(v => v.type === (sales ? "Sales" : "Purchase") && v.party === party && v.entries.some(e => e.ledger === party));
    const line = prev && prev.entries.find(e => e.ledger !== party && e.side === (sales ? "cr" : "dr") && e.group !== "Duties & Taxes" && !["Cash-in-Hand", "Bank Accounts"].includes(e.group));
    if (line) head = { ledger: line.ledger, group: line.group || head.group };
  }
  const p = { ledger: partyLedger, side: sales ? "dr" : "cr", amount, group: partyGroup }, h = { ...head, side: sales ? "cr" : "dr", amount };
  let d = { type: sales ? "Sales" : "Purchase", entries: sales ? [p, h] : [h, p], party, amount, natureLabel: sales ? "Credit sale" : "Credit purchase",
    narration: ["Bill" + (f.billNo ? " " + f.billNo : ""), party].filter(Boolean).join(" \u2014 "), source: "live", liveVia: f.via === "qr" ? "qr" : "text",
    date: /^\d{4}-\d{2}-\d{2}$/.test(f.date || "") ? f.date : null, billNo: f.billNo || "", partyGstin: gstinValid(f.partyGstin) ? f.partyGstin : "", partyMissing: !party };
  const tax = { cgst: Number(f.cgst) || 0, sgst: Number(f.sgst) || 0, igst: Number(f.igst) || 0 }; const taxSum = Math.round(tax.cgst + tax.sgst) + Math.round(tax.igst);
  if (settings && settings.gstRegistered && !settings.composition && taxSum > 0 && taxSum < amount) {
    d.billTax = tax; d = { ...d, ...gstBillSplit(d, tax) };
  }
  return d;
}

/* ===== Seed to Sprout: a request to the publisher, answered by a person ===== */
/* The idea, a name and a mobile number go to the publisher's server (Firebase); a person types the answer and it comes back to this screen.
   Plans made by the earlier AI version of this tool stay readable through normalizePlan / sanitizePlans below. */
const IN_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman & Nicobar Islands","Chandigarh","Dadra & Nagar Haveli and Daman & Diu","Delhi","Jammu & Kashmir","Ladakh","Lakshadweep","Puducherry"];
const SPROUT_ORGS = ["Not decided — suggest one","Proprietorship","Partnership firm","LLP","Private Limited company","One Person Company","Trust","Society","Section 8 company"];
const SPROUT_TURNOVER = ["Not sure","Below ₹20 lakh","₹20–40 lakh","₹40 lakh – ₹1.5 crore","₹1.5–5 crore","Above ₹5 crore"];
const SPROUT_STAFF = ["Only me","1–9 people","10–19 people","20 or more"];
const SPROUT_EXAMPLES = ["Kirana shop","Home bakery selling online","Small restaurant","Boutique / tailoring","Software company","Coaching classes","NGO for education","Transport business with 2 lorries"];
const SPROUT_MAX_PLANS = 25;
const SPROUT_SLOTS = 10;          // one person can hold this many requests at a time; firestore.rules enforces the same number
const SPROUT_ANSWER_MAX = 8000;   // longest answer the server accepts
const LANG_NAME = { "en-IN": "English", "hi-IN": "Hindi", "kn-IN": "Kannada" };

function cleanIdea(t) { return String(t || "").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 600); }
function cleanName(t) { return String(t || "").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); }
/* Indian mobile number: spaces, dashes, +91, 91 or one leading 0 are dropped, so ten digits remain. */
function cleanPhone(t) {
  let d = String(t || "").replace(/\D/g, "");
  if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2); else if (d.length === 11 && d[0] === "0") d = d.slice(1);
  return d.slice(0, 12);
}
function phoneValid(p) { return /^[6-9]\d{9}$/.test(String(p || "")); }
/* Which of the three must-have fields still need attention. */
function sproutIssues(f) {
  const out = [];
  if (cleanIdea(f && f.idea).length < 3) out.push("idea");
  if (cleanName(f && f.name).length < 2) out.push("name");
  if (!phoneValid(cleanPhone(f && f.phone))) out.push("phone");
  return out;
}
function sproutFreeSlot(reqs) {
  const used = new Set((reqs || []).map(r => r && r.slot));
  for (let i = 0; i < SPROUT_SLOTS; i++) if (!used.has(i)) return i;
  return -1;
}
/* The record that is sent. The caller adds createdAt (the server's clock). Field list and limits match firestore.rules. */
function buildSproutRequest(uid, slot, f, lang, app) {
  const form = (f && f.form) || {};
  const S = (v, n) => String(v == null ? "" : v).replace(/[<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  return { uid: String(uid), slot, name: cleanName(f.name), phone: cleanPhone(f.phone), idea: cleanIdea(f.idea),
    state: S(form.state, 60) || "Karnataka", town: S(form.town, 60), org: S(form.org, 60), turnover: S(form.turnover, 60), staff: S(form.staff, 60),
    lang: LANG_NAME[lang] ? lang : "en-IN", app: S(app, 20), status: "new", answer: "", answeredAt: null };
}
function sproutTime(v) {
  try {
    if (!v) return "";
    if (typeof v === "string") return isNaN(Date.parse(v)) ? "" : new Date(v).toISOString();
    if (typeof v.toDate === "function") return v.toDate().toISOString();
    if (typeof v.seconds === "number") return new Date(v.seconds * 1000).toISOString();
    if (v instanceof Date) return v.toISOString();
  } catch (e) {}
  return "";
}
/* Whatever the server holds, the screen only ever sees this one shape. `pending` = this phone's change has not reached the server yet. */
function normalizeRequest(id, d, pending) {
  if (!d || typeof d !== "object") return null;
  const S = (v) => typeof v === "string" ? v : v == null ? "" : String(v);
  const answered = d.status === "answered" && S(d.answer).trim() !== "";
  return { id: String(id), uid: S(d.uid), slot: Number.isInteger(d.slot) ? d.slot : -1, name: S(d.name), phone: S(d.phone), idea: S(d.idea),
    state: S(d.state), town: S(d.town), org: S(d.org), turnover: S(d.turnover), staff: S(d.staff), lang: LANG_NAME[d.lang] ? d.lang : "en-IN",
    at: sproutTime(d.createdAt), status: answered ? "answered" : pending ? "sending" : "new",
    answer: answered ? S(d.answer) : "", answeredAt: answered ? sproutTime(d.answeredAt) : "", pending: !!pending };
}
/* The asker sees the newest first. The owner sees waiting requests first, the one waiting longest on top, then answered ones, latest answer first. */
function sortRequests(list, forOwner) {
  const t = (r) => r.at || "9999"; // still being sent: no server time yet, so treat it as the newest
  const a = (list || []).filter(Boolean).slice();
  if (!forOwner) return a.sort((x, y) => t(y).localeCompare(t(x)));
  return a.sort((x, y) => {
    const wx = x.status !== "answered", wy = y.status !== "answered";
    if (wx !== wy) return wx ? -1 : 1;
    return wx ? t(x).localeCompare(t(y)) : String(y.answeredAt).localeCompare(String(x.answeredAt));
  });
}
function sproutWaiting(reqs) { return (reqs || []).filter(r => r && r.status !== "answered").length; }
/* Answers the asker has not opened yet. `seen` maps request id -> the answer time that was opened, so an edited answer counts as new again. */
function sproutUnseen(reqs, seen) { return (reqs || []).filter(r => r && r.status === "answered" && (seen || {})[r.id] !== r.answeredAt).length; }
function sproutWhen(iso) {
  if (!iso) return "";
  try { return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; }
}
function sproutDetails(r) {
  return [r.org && !/^Not decided/.test(r.org) ? r.org : "", r.turnover && r.turnover !== "Not sure" ? "Turnover " + r.turnover : "", r.staff ? "People: " + r.staff : ""].filter(Boolean);
}
function requestToText(r, forOwner) {
  const L = ["*Seed to Sprout — request*", r.idea, r.state + (r.town ? ", " + r.town : "")];
  const more = sproutDetails(r); if (more.length) L.push(more.join(" · "));
  if (forOwner) L.push("From: " + r.name + ", " + r.phone, "Answer wanted in: " + (LANG_NAME[r.lang] || "English"));
  if (r.at) L.push("Sent: " + sproutWhen(r.at));
  if (r.status === "answered") L.push("", "*Answer*" + (r.answeredAt ? " (" + sproutWhen(r.answeredAt) + ")" : ""), r.answer);
  L.push("", "— Kaarkun · Seed to Sprout");
  return L.join("\n");
}
function sproutWaLink(phone, text) { return "https://wa.me/91" + cleanPhone(phone) + (text ? "?text=" + encodeURIComponent(text) : ""); }
/* Plain words for what went wrong while sending, deleting or answering. */
function sproutSendError(e) {
  const c = String((e && e.code) || "");
  if (c === "full") return "You already have " + SPROUT_SLOTS + " requests here. Delete an old one to send a new one.";
  if (c === "off") return "Requests are not switched on in this copy of the app yet.";
  if (c === "permission-denied") return "The request was not accepted. Check the name and the 10-digit mobile number, then try again.";
  if (c === "unavailable" || c === "deadline-exceeded" || c === "auth/network-request-failed" || c === "chunk") return "Couldn't reach the server. Check your internet and try again.";
  if (c === "resource-exhausted" || c === "auth/too-many-requests") return "The service is busy right now. Please try again after some time.";
  if (c === "auth/operation-not-allowed" || c === "auth/admin-restricted-operation") return "Requests are not switched on yet. Please try again later.";
  return "Something went wrong" + (c ? " (" + c.slice(0, 60) + ")" : "") + ". Please try again.";
}
function ownerAuthError(e) {
  const c = String((e && e.code) || "");
  if (c === "not-owner") return "This account is not set up as an owner account.";
  if (c === "auth/invalid-credential" || c === "auth/wrong-password" || c === "auth/user-not-found" || c === "auth/invalid-email" || c === "auth/missing-password") return "Email or password is not right.";
  if (c === "auth/user-disabled") return "This account has been switched off.";
  if (c === "auth/too-many-requests") return "Too many tries. Wait a few minutes and try again.";
  if (c === "off") return "Requests are not switched on in this copy of the app yet.";
  if (c === "unavailable" || c === "auth/network-request-failed" || c === "chunk") return "Couldn't reach the server. Check your internet and try again.";
  return "Couldn't sign in" + (c ? " (" + c.slice(0, 60) + ")" : "") + ".";
}

/* Plans saved by the earlier AI version: whatever shape was stored, the screen only ever sees this one. Returns null when there is nothing usable. */
function normalizePlan(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const S = (v) => v == null ? "" : typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : Array.isArray(v) ? v.map(S).filter(Boolean).join(", ") : "";
  const A = (v) => Array.isArray(v) ? v : (v == null || v === "") ? [] : [v];
  const O = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? v : null;
  const need = (v) => { const t = S(v).toLowerCase(); return /mandat|compuls|must|required/.test(t) ? "mandatory" : /option|volunt/.test(t) ? "optional" : "conditional"; };
  const item = (x) => typeof x === "string" ? { name: x.trim(), authority: "", need: "conditional", when: "", govtFee: "", profFee: "", time: "", portal: "", documents: [] }
    : O(x) ? { name: S(x.name), authority: S(x.authority), need: need(x.need), when: S(x.when), govtFee: S(x.govtFee), profFee: S(x.profFee), time: S(x.time), portal: S(x.portal), documents: A(x.documents).map(S).filter(Boolean) } : null;
  const st = O(raw.structure) || {}, costs = O(raw.costs) || {};
  const plan = {
    title: S(raw.title), summary: S(raw.summary),
    structure: { recommended: S(st.recommended), why: S(st.why), alternatives: S(st.alternatives) },
    registrations: A(raw.registrations).map(item).filter(x => x && x.name),
    approvals: A(raw.approvals).map(item).filter(x => x && x.name),
    taxes: A(raw.taxes).map(x => typeof x === "string" ? { name: x.trim(), applies: "", rate: "", returns: "" } : O(x) ? { name: S(x.name), applies: S(x.applies), rate: S(x.rate), returns: S(x.returns) } : null).filter(x => x && x.name),
    documents: A(raw.documents).map(x => typeof x === "string" ? { name: x.trim(), use: "" } : O(x) ? { name: S(x.name), use: S(x.use || x.for) } : null).filter(x => x && x.name),
    costs: { items: A(costs.items).map(x => O(x) ? { item: S(x.item), govt: S(x.govt), professional: S(x.professional) } : null).filter(x => x && x.item), totalRange: S(costs.totalRange), note: S(costs.note) },
    firstSteps: A(raw.firstSteps).map(S).filter(Boolean),
    cautions: A(raw.cautions).map(S).filter(Boolean),
  };
  if (!plan.documents.length) { // answer cut off before the master checklist: build it from the per-item lists
    const seen = new Set();
    [...plan.registrations, ...plan.approvals].forEach(it => it.documents.forEach(d => { const k = d.toLowerCase(); if (!seen.has(k) && seen.size < 20) { seen.add(k); plan.documents.push({ name: d, use: it.name }); } }));
  }
  const hasBody = plan.summary || plan.registrations.length || plan.approvals.length || plan.taxes.length || plan.documents.length;
  return hasBody ? plan : null;
}

/* Saved plans read back from storage or a backup file are re-checked, so a damaged record can never break the screen. */
function sanitizePlans(list) {
  return (Array.isArray(list) ? list : []).map(r => {
    if (!r || typeof r !== "object" || !r.form || typeof r.form !== "object") return null;
    const plan = normalizePlan(r.plan); if (!plan) return null;
    return { id: String(r.id || "p" + Math.random().toString(36).slice(2)), at: r.at || new Date().toISOString(), idea: String(r.idea || plan.title || ""),
      form: { state: String(r.form.state || ""), town: String(r.form.town || ""), org: String(r.form.org || SPROUT_ORGS[0]), turnover: String(r.form.turnover || SPROUT_TURNOVER[0]), staff: String(r.form.staff || SPROUT_STAFF[0]) },
      lang: r.lang || "en-IN", model: String(r.model || ""), partial: !!r.partial, plan, ticks: Array.isArray(r.ticks) ? r.ticks.filter(t => typeof t === "string") : [] };
  }).filter(Boolean).slice(0, SPROUT_MAX_PLANS);
}

const NEED_LABEL = { mandatory: "Mandatory", conditional: "If applicable", optional: "Optional" };
function planToText(rec) {
  const p = rec.plan, L = [];
  L.push(`*Seed to Sprout — ${p.title || rec.idea}*`, `${rec.form.state}${rec.form.town ? ", " + rec.form.town : ""}`);
  if (p.summary) L.push("", p.summary);
  if (p.structure.recommended) L.push("", `*Form of organisation:* ${p.structure.recommended}${p.structure.why ? " — " + p.structure.why : ""}`);
  const block = (title, arr) => { if (!arr.length) return; L.push("", `*${title}*`); arr.forEach((x, i) => L.push(`${i + 1}. ${x.name} (${NEED_LABEL[x.need]})${x.govtFee ? " · Govt fee: " + x.govtFee : ""}${x.time ? " · " + x.time : ""}`)); };
  block("Registrations", p.registrations); block("Approvals & licences", p.approvals);
  if (p.taxes.length) { L.push("", "*Taxes*"); p.taxes.forEach(t => L.push(`• ${t.name}${t.rate ? " — " + t.rate : ""}`)); }
  if (p.documents.length) { L.push("", "*Documents to keep ready*"); p.documents.forEach(d => L.push(`${(rec.ticks || []).includes(d.name) ? "☑" : "☐"} ${d.name}`)); }
  if (p.costs.totalRange) L.push("", `*Indicative setup cost:* ${p.costs.totalRange}`);
  if (p.firstSteps.length) { L.push("", "*First steps*"); p.firstSteps.forEach((s, i) => L.push(`${i + 1}. ${s}`)); }
  L.push("", "_Indicative guidance prepared by AI in Kaarkun. Fees and rules change — confirm with your CA before acting._");
  return L.join("\n");
}

/* ===== Seed data ===== */
const seedLedgers = [
  { name: "Capital A/c", group: "Capital Account", opening: -55000 },
  { name: "SBI Bank A/c", group: "Bank Accounts", opening: 40000 },
  { name: "Cash", group: "Cash-in-Hand", opening: 15000 },
  { name: "Sales", group: "Sales Accounts", opening: 0 },
  { name: "Consulting Income", group: "Indirect Incomes", opening: 0 },
  { name: "Office Expenses", group: "Indirect Expenses", opening: 0 },
  { name: "Travelling Exp", group: "Indirect Expenses", opening: 0 },
  { name: "Computer", group: "Fixed Assets", opening: 0 },
];
const mkV = (id, date, type, narration, dr, cr, amount) => ({ id, date, type, narration, entries: [{ ledger: dr, side: "dr", amount }, { ledger: cr, side: "cr", amount }] });
const seedVouchers = [
  mkV("s1", "2025-06-10", "Receipt", "Consulting fees — Janani Society", "SBI Bank A/c", "Consulting Income", 12000),
  mkV("s2", "2025-06-12", "Sales", "Cash sales", "Cash", "Sales", 5000),
  mkV("s3", "2025-06-12", "Payment", "Office supplies — Sharma Stationers", "Office Expenses", "Cash", 1200),
  mkV("s4", "2025-06-15", "Payment", "Fuel — site visit", "Travelling Exp", "Cash", 2000),
  mkV("s5", "2025-06-18", "Payment", "Bought computer", "Computer", "SBI Bank A/c", 30000),
];

/* ===== Balance engine ===== */
function computeBalances(ledgers, vouchers) {
  const bal = {}; ledgers.forEach(l => { bal[l.name] = l.opening || 0; });
  vouchers.forEach(vc => vc.entries.forEach(e => { if (!(e.ledger in bal)) bal[e.ledger] = 0; bal[e.ledger] += e.side === "dr" ? e.amount : -e.amount; }));
  return bal;
}

function balancesAsOn(ledgers, vouchers, asOn) {
  const bal = {}; ledgers.forEach(l => { bal[l.name] = l.opening || 0; });
  vouchers.filter(v => v.date <= asOn).forEach(vc => vc.entries.forEach(e => { if (!(e.ledger in bal)) bal[e.ledger] = 0; bal[e.ledger] += e.side === "dr" ? e.amount : -e.amount; }));
  return bal;
}
function flowsBetween(vouchers, from, to) {
  const f = {};
  vouchers.filter(v => v.date >= from && v.date <= to).forEach(vc => vc.entries.forEach(e => { f[e.ledger] = (f[e.ledger] || 0) + (e.side === "dr" ? e.amount : -e.amount); }));
  return f;
}
/* GST split: rebuilds a 2-line Sales/Purchase voucher into base + CGST/SGST (or IGST) lines */
function gstSplitEntries(d, rate, igst) {
  const orig = d.origEntries || d.entries.filter(e => !/^(Output|Input) (CGST|SGST|IGST)$/.test(e.ledger));
  const money = orig.find(e => ["Cash-in-Hand", "Bank Accounts", "Sundry Debtors", "Sundry Creditors"].includes(e.group)) || orig[d.type === "Sales" ? 0 : 1];
  const baseLine = orig.find(e => e !== money) || orig[d.type === "Sales" ? 1 : 0];
  const total = d.amount;
  if (!rate) return { entries: [ { ...money, amount: total }, { ...baseLine, amount: total } ].sort((a,b)=>a.side==="dr"?-1:1), origEntries: orig, gstRate: 0, gstIgst: !!igst };
  const base = Math.round(total * 100 / (100 + rate));
  const tax = total - base; const half = Math.floor(tax / 2);
  const pre = d.type === "Sales" ? "Output" : "Input";
  const taxSide = d.type === "Sales" ? "cr" : "dr";
  const taxLines = igst
    ? [{ ledger: pre + " IGST", side: taxSide, amount: tax, group: "Duties & Taxes" }]
    : [{ ledger: pre + " CGST", side: taxSide, amount: half, group: "Duties & Taxes" }, { ledger: pre + " SGST", side: taxSide, amount: tax - half, group: "Duties & Taxes" }];
  const entries = d.type === "Sales"
    ? [ { ...money, side: "dr", amount: total }, { ...baseLine, side: "cr", amount: base }, ...taxLines ]
    : [ { ...baseLine, side: "dr", amount: base }, ...taxLines, { ...money, side: "cr", amount: total } ];
  return { entries, origEntries: orig, gstRate: rate, gstIgst: !!igst };
}

/* ===== Tally XML ===== */
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const tallyDate = (iso) => { const [y,m,d]=iso.split("-"); return `${y}${m}${d}`; };
function buildTallyXML({ ledgers, vouchers, scope, from, to, company = "Kaarkun" }) {
  const inRange = vouchers.filter(v => v.date >= from && v.date <= to);
  const used = new Set(); inRange.forEach(v => v.entries.forEach(e => used.add(e.ledger)));
  const masters = ledgers.filter(l => scope === "masters" ? true : used.has(l.name) || scope === "both");
  let msgs = "";
  if (scope === "masters" || scope === "both") masters.forEach(l => {
    msgs += `\n   <TALLYMESSAGE xmlns:UDF="TallyUDF">\n    <LEDGER NAME="${esc(l.name)}" ACTION="Create">\n     <PARENT>${esc(l.group)}</PARENT>\n     <OPENINGBALANCE>${(-(l.opening||0)).toFixed(2)}</OPENINGBALANCE>\n    </LEDGER>\n   </TALLYMESSAGE>`;
  });
  let vno = 0;
  if (scope === "vouchers" || scope === "both") inRange.forEach(v => { vno += 1;
    let le = ""; v.entries.forEach(e => {
      le += `\n     <ALLLEDGERENTRIES.LIST>\n      <LEDGERNAME>${esc(e.ledger)}</LEDGERNAME>\n      <ISDEEMEDPOSITIVE>${e.side==="dr"?"Yes":"No"}</ISDEEMEDPOSITIVE>\n      <AMOUNT>${(e.side==="dr"?-e.amount:e.amount).toFixed(2)}</AMOUNT>\n     </ALLLEDGERENTRIES.LIST>`;
    });
    msgs += `\n   <TALLYMESSAGE xmlns:UDF="TallyUDF">\n    <VOUCHER VCHTYPE="${esc(v.type)}" ACTION="Create">\n     <DATE>${tallyDate(v.date)}</DATE>\n     <VOUCHERTYPENAME>${esc(v.type)}</VOUCHERTYPENAME>\n     <VOUCHERNUMBER>KK-${String(vno).padStart(4,"0")}</VOUCHERNUMBER>\n     <NARRATION>${esc(v.narration||"")}</NARRATION>${le}\n    </VOUCHER>\n   </TALLYMESSAGE>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<ENVELOPE>\n <HEADER>\n  <TALLYREQUEST>Import Data</TALLYREQUEST>\n </HEADER>\n <BODY>\n  <IMPORTDATA>\n   <REQUESTDESC>\n    <REPORTNAME>${scope==="vouchers"?"Vouchers":"All Masters"}</REPORTNAME>\n   </REQUESTDESC>\n   <REQUESTDATA>${msgs}\n   </REQUESTDATA>\n  </IMPORTDATA>\n </BODY>\n</ENVELOPE>`;
}

/* ===== Persistence ===== */
const STORE_KEY = "karkoon:v1";
const OLD_STORE_KEY = "tellridhay:v1";
async function loadState(){
  try{ if(typeof window!=="undefined"&&window.storage){const r=await window.storage.get(STORE_KEY); if(r&&r.value)return JSON.parse(r.value);} }catch(e){}
  try{ const s=localStorage.getItem(STORE_KEY); if(s) return JSON.parse(s); }catch(e){}
  try{ const s=localStorage.getItem(OLD_STORE_KEY); if(s) return JSON.parse(s); }catch(e){}
  return null;
}
async function saveState(s){
  try{ if(typeof window!=="undefined"&&window.storage){ await window.storage.set(STORE_KEY, JSON.stringify(s)); return; } }catch(e){}
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }catch(e){}
}

/* ===== Logo ===== */
function Logo({ size = 28, variant = "light" }) {
  // "Clerk's nib" K: stem and leg in the theme colour, the arm is a gold pen nib.
  // variant "dark" is for a fixed dark tile; otherwise the colours come from the active theme.
  const k = variant === "dark" ? "#FBF6EF" : "var(--kk-logo)";
  const nib = variant === "dark" ? "#FFCB3D" : "var(--kk-logo-accent)";
  return (
    <svg width={size} height={size} viewBox="3 -3.5 96 96" fill="none" role="img" aria-label="Kaarkun">
      <rect x="16" y="11" width="15" height="74" rx="7.5" fill={k} />
      <path d="M41 55 L73 79" stroke={k} strokeWidth="15" strokeLinecap="round" />
      <g transform="translate(32 52) rotate(-41) scale(1.13)">
        <path fillRule="evenodd" fill={nib} d="M0 0 C11 -3 21 -12 33 -12 C39 -12 43 -9 47 -8 L57 -8 L57 8 L47 8 C43 9 39 12 33 12 C21 12 11 3 0 0 Z M6 -1.2 H27.7 V1.2 H6 Z M34.4 0 A3.4 3.4 0 1 0 27.6 0 A3.4 3.4 0 1 0 34.4 0 Z" />
      </g>
    </svg>
  );
}
function Wordmark({ variant = "light", size = 18 }) {
  const c = variant === "dark" ? GOLD : BURGUNDY;
  return (<span style={{ fontSize: size, color: c }} className="font-bold tracking-tight">Kaar<span style={{ color: variant === "dark" ? GOLD_BRIGHT : BURGUNDY }}>kun</span></span>);
}

function Money({ n, kind }) {
  const c = kind === "e" ? EXP : kind === "i" ? INC : INK;
  return <span style={{ color: c }} className="font-mono font-semibold tabular-nums">{fmt(n)}</span>;
}

/* ================================================================= */
export default function App() {
  const [ready, setReady] = useState(false);
  const [view, setView] = useState("auth");
  const [tab, setTab] = useState("speak");
  const [report, setReport] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  const [user, setUser] = useState(null);
  const [companies, setCompanies] = useState([{ id: "c1", name: "My Business", ledgers: seedLedgers, vouchers: seedVouchers, audit: [] }]);
  const [activeCo, setActiveCo] = useState("c1");
  const [locked, setLocked] = useState(false);
  const co = companies.find(c => c.id === activeCo) || companies[0];
  const ledgers = co.ledgers, vouchers = co.vouchers;
  const setCo = (fn) => setCompanies(prev => prev.map(c => c.id === co.id ? fn(c) : c));
  const setLedgers = (fn) => setCo(c => ({ ...c, ledgers: typeof fn === "function" ? fn(c.ledgers) : fn }));
  const setVouchers = (fn) => setCo(c => ({ ...c, vouchers: typeof fn === "function" ? fn(c.vouchers) : fn }));
  const pushAudit = (entry) => setCo(c => ({ ...c, audit: [{ at: new Date().toISOString(), ...entry }, ...(c.audit || [])] }));
  const [settings, setSettings] = useState({ accountType: "business", mode: "complete", wakeOnLock: false, lang: "en-IN", gstRegistered: false, composition: false, theme: "classic" });
  const [plans, setPlans] = useState([]); // Seed to Sprout plans — belong to the user, not to a company

  useEffect(() => { (async () => {
    const s = await loadState();
    if (s) {
      setUser(s.user||null);
      if (s.companies && s.companies.length) { setCompanies(s.companies); setActiveCo(s.activeCo || s.companies[0].id); }
      else if (s.ledgers || s.vouchers) setCompanies([{ id: "c1", name: "My Business", ledgers: s.ledgers||seedLedgers, vouchers: s.vouchers||seedVouchers, audit: [] }]);
      if (s.settings) setSettings(prev => ({ ...prev, ...s.settings }));
      setPlans(sanitizePlans(s.plans));
      if (s.user) { setView("app"); if (s.settings && s.settings.pin) setLocked(true); }
    }
    setReady(true);
  })(); }, []);
  useEffect(() => { if (ready) saveState({ user, companies, activeCo, settings, plans }); }, [user, companies, activeCo, settings, plans, ready]);

  const cfg = TYPE_CFG[settings.accountType];
  /* Seed to Sprout requests: connect only once this phone has sent a request or the owner has signed in. */
  const sprout = useSproutLink(ready && sproutConfigured() && !!(settings.sproutUsed || settings.sproutOwner));
  useEffect(() => { const h = () => { setReport(null); setTab("sprout"); }; window.addEventListener("kaarkun:open-sprout", h); return () => window.removeEventListener("kaarkun:open-sprout", h); }, []);
  const balances = useMemo(() => computeBalances(ledgers, vouchers), [ledgers, vouchers]);
  const todayStats = useMemo(() => {
    const t = todayISO(); let spent = 0, recv = 0;
    vouchers.filter(v => v.date === t).forEach(v => { const a = v.entries[0]?.amount||0; if (["Payment","Purchase"].includes(v.type)) spent+=a; if (["Receipt","Sales"].includes(v.type)) recv+=a; });
    return { spent, recv };
  }, [vouchers]);

  function addVoucher(draft) {
    const date = draft.date || todayISO();
    const alerts = computeAlerts(draft, date, { ledgers, vouchers, settings });
    const id = "v" + Date.now();
    const fallbackGroup = draft.type === "Journal" ? "Suspense A/c" : "Indirect Expenses";
    setLedgers(prev => { const names=new Set(prev.map(l=>l.name)); const add=[]; draft.entries.forEach(e=>{ if(e.ledger && !names.has(e.ledger)) add.push({name:e.ledger,group:e.group||fallbackGroup,opening:0}); });
      const next = add.length?[...prev,...add]:prev;
      // live scan: keep the party's GSTIN on its ledger, so the next bill from them is matched by GSTIN
      const keepG = draft.partyGstin && draft.party && next.some(l => l.name === draft.party && !l.gstin);
      return keepG ? next.map(l => (l.name === draft.party && !l.gstin) ? { ...l, gstin: draft.partyGstin } : l) : next; });
    setVouchers(prev => [{ id, date, type:draft.type, narration:draft.narration, party:draft.party||"", alerts,
      log: [{ at: new Date().toISOString(), action: "created", note: (draft.source==="photo"?"from scan":draft.source==="live"?"from live scan":"by voice/typing") }],
      entries:draft.entries.filter(e=>e.ledger).map(({ledger,side,amount,group})=>({ledger,side,amount,group})) }, ...prev]);
    return id;
  }

  function downloadBackup() {
    const blob = new Blob([JSON.stringify({ user, companies, activeCo, settings, plans, exportedAt: new Date().toISOString() }, null, 1)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = `Kaarkun_backup_${todayISO()}.json`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function restoreBackup(obj) {
    if (!obj || !obj.companies) throw new Error("bad file");
    setCompanies(obj.companies); setActiveCo(obj.activeCo || obj.companies[0].id);
    if (obj.settings) setSettings(prev => ({ ...prev, ...obj.settings }));
    if (obj.user) setUser(obj.user);
    if (obj.plans) setPlans(sanitizePlans(obj.plans));
  }
  const updatePlan = (id, patch) => setPlans(prev => prev.map(p => p.id === id ? { ...p, ...patch } : p));
  const deletePlan = (id) => setPlans(prev => prev.filter(p => p.id !== id));
  function addCompany(name) {
    const id = "c" + Date.now();
    setCompanies(prev => [...prev, { id, name, audit: [], vouchers: [], ledgers: [
      { name: "Capital A/c", group: "Capital Account", opening: 0 },
      { name: "Cash", group: "Cash-in-Hand", opening: 0 },
      { name: "Sales", group: "Sales Accounts", opening: 0 },
    ] }]);
    setActiveCo(id);
  }
  function importTallyMasters(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, "text/xml");
    const nodes = [...doc.querySelectorAll("LEDGER")];
    const found = nodes.map(n => {
      const name = n.getAttribute("NAME") || n.querySelector("NAME")?.textContent || "";
      const parent = n.querySelector("PARENT")?.textContent || "Suspense A/c";
      const ob = parseFloat(n.querySelector("OPENINGBALANCE")?.textContent || "0") || 0;
      return { name: name.trim(), group: GROUP_NAMES.includes(parent.trim()) ? parent.trim() : "Suspense A/c", opening: -ob };
    }).filter(l => l.name);
    let added = 0;
    setLedgers(prev => { const names = new Set(prev.map(l => l.name.toLowerCase())); const add = found.filter(l => !names.has(l.name.toLowerCase())); added = add.length; return add.length ? [...prev, ...add] : prev; });
    return { total: found.length, added };
  }

  function updateVoucher(nv) {
    setLedgers(prev => { const names=new Set(prev.map(l=>l.name)); const add=[]; nv.entries.forEach(e=>{ if(e.ledger && !names.has(e.ledger)) add.push({name:e.ledger,group:e.group||"Indirect Expenses",opening:0}); }); return add.length?[...prev,...add]:prev; });
    const draftLike = { type:nv.type, narration:nv.narration, party:nv.party||"", amount:nv.entries[0]?.amount||0, entries:nv.entries };
    const alerts = computeAlerts(draftLike, nv.date, { ledgers, vouchers, settings });
    setVouchers(prev => prev.map(x => {
      if (x.id !== nv.id) return x;
      const oldAmt = x.entries[0]?.amount, newAmt = nv.entries[0]?.amount;
      const log = [...(x.log||[]), { at: new Date().toISOString(), action: "edited", note: oldAmt!==newAmt ? `amount ₹${oldAmt} → ₹${newAmt}` : "details changed" }];
      return { ...nv, alerts, log };
    }));
  }
  function deleteVoucher(id) {
    const v = vouchers.find(x => x.id === id);
    if (v) pushAudit({ action: "voucher deleted", note: `${v.date} · ${v.type} · ₹${v.entries[0]?.amount||0} · ${v.narration||""}` });
    setVouchers(prev => prev.filter(x => x.id !== id));
  }
  function alterLedger(oldName, upd) {
    setLedgers(prev => prev.map(l => l.name===oldName ? { ...l, name: upd.name, group: upd.group, opening: upd.opening } : l));
    if (upd.name !== oldName) setVouchers(prev => prev.map(v => ({ ...v, party: v.party===oldName?upd.name:v.party, entries: v.entries.map(e => e.ledger===oldName ? { ...e, ledger: upd.name } : e) })));
  }
  function deleteLedger(name) { setLedgers(prev => prev.filter(l => l.name !== name)); }

  useEffect(() => {
    try {
      const C = typeof window !== "undefined" ? window.Capacitor : null;
      if (C && C.isNativePlatform && C.isNativePlatform() && C.nativePromise) {
        const p = C.nativePromise("SystemBars", "setStyle", { style: settings.theme === "dark" ? "DARK" : "LIGHT" });
        if (p && p.catch) p.catch(() => {});
      }
    } catch (e) { /* older app shell: nothing to do */ }
  }, [settings.theme]);

  if (!ready) return <div style={{ background: "#F6F2EF" }} className="min-h-screen grid place-items-center text-stone-400">Loading…</div>;

  return (
    <div className="kk min-h-screen w-full flex justify-center p-3" style={{ background: "var(--kk-outer)",
      paddingTop: "calc(0.75rem + var(--safe-area-inset-top, env(safe-area-inset-top, 0px)))",
      paddingBottom: "calc(0.75rem + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))",
      ...themeVars(THEMES[settings.theme] || THEMES.classic) }}>
      <style>{THEME_CSS}</style>
      <div style={{ background: PAPER, color: INK }} className="w-full max-w-[420px] rounded-[28px] overflow-hidden shadow-2xl flex flex-col relative">
        {view === "auth" && <Auth onGoogle={() => { setUser({ name:"You", via:"Google" }); setView("onboard"); }} onMobile={() => setView("otp")} />}
        {view === "otp" && <Otp onBack={() => setView("auth")} onDone={() => { setUser({ name:"You", via:"Mobile" }); setView("onboard"); }} />}
        {view === "onboard" && <Onboard settings={settings} setSettings={setSettings} onFinish={(needSetup, banks, cashOpen) => {
          setLedgers(prev => {
            let L = prev.slice();
            if (banks.length) L = L.filter(l => l.group !== "Bank Accounts");
            banks.forEach(b => L.push({ name: b.name, group: "Bank Accounts", opening: b.opening || 0 }));
            L = L.map(l => l.name === "Cash" ? { ...l, opening: cashOpen } : l);
            const assets = L.filter(l => ["Bank Accounts","Cash-in-Hand"].includes(l.group)).reduce((s,l)=>s+(l.opening||0),0);
            return L.map(l => l.name === "Capital A/c" ? { ...l, opening: -assets } : l);
          });
          setView(needSetup ? "setup" : "app");
        }} />}
        {view === "setup" && <Setup ledgers={ledgers} setLedgers={setLedgers} onDone={() => setView("app")} />}
        {view === "app" && (
          <AppShell
            tab={tab} setTab={(t)=>{setReport(null);setTab(t);}} report={report} setReport={setReport}
            ledgers={ledgers} vouchers={vouchers} balances={balances} todayStats={todayStats} addVoucher={addVoucher}
            updateVoucher={updateVoucher} deleteVoucher={deleteVoucher} alterLedger={alterLedger} deleteLedger={deleteLedger}
            importTallyMasters={importTallyMasters} bizName={co.name}
            plans={plans} updatePlan={updatePlan} deletePlan={deletePlan} sprout={sprout} setSettings={setSettings}
            settings={settings} cfg={cfg} openSettings={() => setShowSettings(true)}
          />
        )}
        {showSettings && view === "app" && (
          <SettingsSheet settings={settings} setSettings={setSettings} sprout={sprout} onClose={() => setShowSettings(false)}
            companies={companies} activeCo={activeCo} onSwitchCo={(id)=>setActiveCo(id)} onAddCo={addCompany}
            onBackup={downloadBackup} onRestore={restoreBackup}
            onReset={() => { setLedgers(seedLedgers); setVouchers(seedVouchers); }} />
        )}
        {locked && view === "app" && <LockScreen pin={settings.pin} onUnlock={()=>setLocked(false)} />}
      </div>
    </div>
  );
}

/* ===== Lock screen ===== */
function LockScreen({ pin, onUnlock }) {
  const [val, setVal] = useState(""); const [err, setErr] = useState(false);
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8" style={{ background: PAPER }}>
      <Logo size={54} />
      <h2 className="text-xl font-bold mt-4">Kaarkun is locked</h2>
      <p className="text-stone-500 text-sm mt-1 mb-5">Enter your PIN</p>
      <input autoFocus type="password" inputMode="numeric" value={val}
        onChange={e => { const v = e.target.value.replace(/\D/g, "").slice(0, 6); setVal(v); setErr(false); if (v === pin) onUnlock(); }}
        className="w-40 text-center tracking-[0.4em] text-2xl font-mono bg-white border rounded-xl py-3 outline-none"
        style={{ borderColor: err ? EXP : HAIR }} placeholder="••••" />
      <button onClick={() => { if (val === pin) onUnlock(); else setErr(true); }} style={{ background: BURGUNDY }} className="mt-4 text-white rounded-xl px-8 py-3 font-semibold text-sm">Unlock</button>
      {err && <p className="text-xs mt-3" style={{ color: EXP }}>Wrong PIN — try again</p>}
    </div>
  );
}

/* ===== Auth ===== */
function Auth({ onGoogle, onMobile }) {
  const [mobile, setMobile] = useState("");
  return (
    <div className="p-6 flex flex-col min-h-[640px]">
      <div className="text-center pt-10 pb-7">
        <div className="mx-auto mb-4 w-16 h-16 rounded-2xl grid place-items-center" style={{ background: SOFT }}><Logo size={40} /></div>
        <Wordmark size={26} />
        <p className="text-stone-500 text-sm mt-2">Speak. Kaarkun keeps your books.</p>
      </div>
      <button onClick={onGoogle} className="w-full bg-white border rounded-xl py-3.5 font-semibold text-sm flex items-center justify-center gap-2.5 active:scale-[.99] transition" style={{ borderColor: HAIR }}>
        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-7.8Z"/><path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.3 1.1-3.6 1.1-2.8 0-5.1-1.9-6-4.4H2.3v2.8A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M6 14.4a6.6 6.6 0 0 1 0-4.2V7.4H2.3a11 11 0 0 0 0 9.8L6 14.4Z"/><path fill="#EA4335" d="M12 5.6c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.4L6 10.2C6.9 7.6 9.2 5.6 12 5.6Z"/></svg>
        Continue with Google
      </button>
      <div className="flex items-center gap-2.5 text-stone-400 text-xs my-4"><div className="flex-1 h-px" style={{ background: HAIR }} />or use mobile<div className="flex-1 h-px" style={{ background: HAIR }} /></div>
      <div className="bg-white border rounded-xl px-3.5 py-3 flex items-center mb-3" style={{ borderColor: HAIR }}>
        <span className="text-stone-400 text-sm">+91</span>
        <input value={mobile} onChange={e=>setMobile(e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="98765 43210" className="flex-1 outline-none ml-2.5 text-[15px] bg-transparent" inputMode="numeric" />
      </div>
      <button onClick={onMobile} disabled={mobile.length<10} style={{ background: mobile.length<10?"var(--kk-disabled)":BURGUNDY }} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm transition active:scale-[.99]">Send OTP</button>
      <div className="mt-auto pt-6 grid grid-cols-2 gap-2">
        <BrandSwatch variant="light" /><BrandSwatch variant="dark" />
      </div>
    </div>
  );
}
function BrandSwatch({ variant }) {
  const dark = variant === "dark";
  return (
    <div className="rounded-xl p-3 flex items-center gap-2 border" style={{ background: dark ? "#1A0606" : "#fff", borderColor: dark ? "#2E1212" : HAIR }}>
      <Logo size={22} variant={variant} /><Wordmark size={13} variant={variant} />
    </div>
  );
}

function Otp({ onBack, onDone }) {
  const [code, setCode] = useState("");
  return (
    <div className="p-6 flex flex-col min-h-[640px]">
      <button onClick={onBack} className="text-stone-500 flex items-center gap-1 text-sm mb-6 mt-2"><ChevronLeft size={18}/>Back</button>
      <h2 className="text-2xl font-bold tracking-tight">Enter the code</h2>
      <p className="text-stone-500 text-sm mt-1.5 mb-6">Sent to <b className="text-stone-800">+91 98765 43210</b></p>
      <input autoFocus value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="• • • • • •" inputMode="numeric" className="w-full text-center tracking-[0.5em] text-2xl font-mono bg-white border rounded-xl py-4 outline-none mb-5" style={{ borderColor: HAIR }} />
      <button onClick={onDone} disabled={code.length<4} style={{ background: code.length<4?"var(--kk-disabled)":BURGUNDY }} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm active:scale-[.99] transition">Verify &amp; continue</button>
      <div className="mt-6 rounded-xl p-3 text-[11.5px] leading-relaxed" style={{ background: SOFT, color: BURGUNDY }}>🔒 Your books stay private to your account. (Demo: enter any 4–6 digits.)</div>
    </div>
  );
}

/* ===== Onboarding: account type + mode ===== */
function Onboard({ settings, setSettings, onFinish }) {
  const [step, setStep] = useState(0);
  const [setupChoice, setSetupChoice] = useState("auto");
  const [banks, setBanks] = useState([{ name: "", opening: "" }]);
  const [cashOpen, setCashOpen] = useState("");
  const types = [
    { id: "business", icon: <Building2 size={18} />, label: "Business", sub: "Trading / shop / company" },
    { id: "profession", icon: <Briefcase size={18} />, label: "Profession", sub: "CA, doctor, consultant, freelancer" },
    { id: "ngo", icon: <Heart size={18} />, label: "NGO / Trust", sub: "Society, trust, charitable body" },
    { id: "personal", icon: <User size={18} />, label: "Personal", sub: "Household / personal money" },
  ];
  const modes = [
    { id: "complete", icon: <Layers size={18} />, label: "Do complete accounts here", sub: "Full double-entry → P&L, Balance Sheet, the works." },
    { id: "rnp", icon: <ArrowLeftRight size={18} />, label: "Only record receipts & payments", sub: "You use other software. Here just capture cash/bank in & out, then export." },
  ];
  const Choice = ({ sel, id, icon, label, sub, onPick }) => (
    <button onClick={() => onPick(id)} style={sel===id?{borderColor:BURGUNDY,background:SOFT}:{borderColor:HAIR}} className="w-full text-left border-[1.5px] rounded-2xl p-4 mb-3 bg-white transition flex items-start gap-3">
      <span className="w-9 h-9 rounded-xl grid place-items-center shrink-0" style={{ background: sel===id?BURGUNDY:TINT, color: sel===id?"#fff":BURGUNDY }}>{icon}</span>
      <div className="flex-1"><div className="font-bold text-[14.5px]">{label}</div><div className="text-stone-500 text-xs mt-0.5 leading-snug">{sub}</div></div>
      <span style={sel===id?{borderColor:BURGUNDY,background:BURGUNDY,boxShadow:"inset 0 0 0 3px #fff"}:{borderColor:HAIR}} className="w-5 h-5 rounded-full border-2 mt-1 shrink-0" />
    </button>
  );
  return (
    <div className="p-6 flex flex-col min-h-[640px]">
      <div className="flex items-center gap-2 mb-1"><Logo size={22} /><Wordmark size={15} /></div>
      <p className="text-[10px] font-semibold tracking-widest uppercase text-stone-400 mt-4 mb-2">Set up · step {step+1} of 3</p>
      {step === 0 ? (<>
        <h2 className="text-[22px] font-bold tracking-tight leading-tight">What are you keeping accounts for?</h2>
        <p className="text-stone-500 text-sm mt-1.5 mb-4">Tailors your ledgers and report titles.</p>
        {types.map(t => <Choice key={t.id} sel={settings.accountType} {...t} onPick={(id)=>setSettings(s=>({...s,accountType:id}))} />)}
        <button onClick={()=>setStep(1)} style={{ background: BURGUNDY }} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm mt-1 active:scale-[.99] transition">Next</button>
      </>) : (<>
        <h2 className="text-[22px] font-bold tracking-tight leading-tight">How will you use Kaarkun?</h2>
        <p className="text-stone-500 text-sm mt-1.5 mb-4">You can switch this later in Settings.</p>
        {modes.map(m => <Choice key={m.id} sel={settings.mode} {...m} onPick={(id)=>setSettings(s=>({...s,mode:id}))} />)}
        <div className="rounded-xl p-3 mb-3 text-[11.5px] leading-relaxed" style={{ background: TINT, color: BURGUNDY_DK }}>
          Then: <b>create ledgers now</b> or <b>let Kaarkun create them as you speak</b>?
          <div className="flex gap-2 mt-2">
            {[["auto","As I go"],["define","I'll name them"]].map(([id,lb])=>(
              <button key={id} onClick={()=>setSetupChoice(id)} style={setupChoice===id?{background:BURGUNDY,color:"#fff"}:{background:"#fff",color:BURGUNDY}} className="flex-1 rounded-lg py-2 text-xs font-semibold border" >{lb}</button>
            ))}
          </div>
        </div>
        <button onClick={()=>setStep(2)} style={{ background: BURGUNDY }} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm active:scale-[.99] transition">Next</button>
      </>)}
      {step === 2 && (<>
        <h2 className="text-[22px] font-bold tracking-tight leading-tight">Your bank accounts</h2>
        <p className="text-stone-500 text-sm mt-1.5 mb-1">Add the banks you use, with opening balances.</p>
        <div className="rounded-xl p-2.5 mb-3 text-[11px] leading-relaxed" style={{background:TINT,color:BURGUNDY_DK}}>Tip: use the <b>same ledger names as in your Tally</b> (e.g. “SBI Bank A/c”) so exports import cleanly.</div>
        {banks.map((b,i)=>(
          <div key={i} className="flex gap-2 mb-2">
            <input value={b.name} onChange={e=>setBanks(p=>p.map((x,j)=>j===i?{...x,name:e.target.value}:x))} placeholder="Bank ledger name" className="flex-[2] outline-none text-sm border rounded-lg px-3 py-2.5 bg-white" style={{borderColor:HAIR}} />
            <input value={b.opening} onChange={e=>setBanks(p=>p.map((x,j)=>j===i?{...x,opening:e.target.value.replace(/[^\d.-]/g,"")}:x))} placeholder="Opening ₹" inputMode="numeric" className="flex-1 outline-none text-sm border rounded-lg px-3 py-2.5 bg-white font-mono" style={{borderColor:HAIR}} />
          </div>
        ))}
        <button onClick={()=>setBanks(p=>[...p,{name:"",opening:""}])} className="text-xs font-semibold mb-3" style={{color:BURGUNDY}}>+ Add another bank</button>
        <div className="flex gap-2 mb-3 items-center">
          <span className="text-sm font-semibold flex-[2]">Cash in hand (opening)</span>
          <input value={cashOpen} onChange={e=>setCashOpen(e.target.value.replace(/[^\d.-]/g,""))} placeholder="₹" inputMode="numeric" className="flex-1 outline-none text-sm border rounded-lg px-3 py-2.5 bg-white font-mono" style={{borderColor:HAIR}} />
        </div>
        <button onClick={()=>onFinish(setupChoice==="define", banks.filter(b=>b.name.trim()).map(b=>({name:b.name.trim(),opening:parseFloat(b.opening)||0})), parseFloat(cashOpen)||0)} style={{ background: BURGUNDY }} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm active:scale-[.99] transition">Start using Kaarkun</button>
        <button onClick={()=>onFinish(setupChoice==="define", [], 0)} className="w-full text-stone-400 text-xs py-3">Skip — add banks later</button>
      </>)}
    </div>
  );
}

/* ===== Ledger setup ===== */
function Setup({ ledgers, setLedgers, onDone }) {
  const [name, setName] = useState(""); const [group, setGroup] = useState("Indirect Expenses");
  const grouped = useMemo(() => { const g={}; ledgers.forEach(l=>{(g[l.group]=g[l.group]||[]).push(l);}); return g; }, [ledgers]);
  return (
    <div className="flex flex-col min-h-[640px]">
      <Header title="Add ledgers" />
      <div className="px-4 flex-1 overflow-y-auto">
        <p className="text-stone-500 text-xs mb-3">Grouped as per Tally Prime.</p>
        {Object.entries(grouped).map(([g,ls])=>(
          <div key={g} className="mb-3"><p className="text-[11px] font-semibold text-stone-500 mb-1.5">{g}</p>
            {ls.map(l=>(<div key={l.name} className="bg-white border rounded-xl px-3 py-2.5 mb-1.5 flex items-center justify-between" style={{borderColor:HAIR}}><span className="text-sm font-semibold">{l.name}</span>{l.opening?<span className="text-[11px] text-stone-400 font-mono">Op. {fmt(l.opening)}</span>:null}</div>))}
          </div>
        ))}
        <div className="bg-white border rounded-2xl p-3 mt-2" style={{borderColor:HAIR}}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="New ledger name" className="w-full outline-none text-sm border rounded-lg px-3 py-2.5 mb-2" style={{borderColor:HAIR}} />
          <select value={group} onChange={e=>setGroup(e.target.value)} className="w-full text-sm border rounded-lg px-3 py-2.5 mb-2 bg-white" style={{borderColor:HAIR}}>{GROUP_NAMES.map(g=><option key={g}>{g}</option>)}</select>
          <button onClick={()=>{if(name.trim()){setLedgers(p=>[...p,{name:name.trim(),group,opening:0}]);setName("");}}} style={{color:BURGUNDY,background:TINT}} className="w-full rounded-lg py-2.5 font-semibold text-sm flex items-center justify-center gap-1.5"><Plus size={16}/>Add ledger</button>
        </div>
      </div>
      <div className="p-4"><button onClick={onDone} style={{background:BURGUNDY}} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm active:scale-[.99] transition">Done — start using</button></div>
    </div>
  );
}

function Header({ title, right }) {
  return (<div className="px-4 pt-5 pb-3 flex items-center justify-between shrink-0">
    <div className="flex items-center gap-2"><Logo size={26} /><b className="text-[15px]">{title}</b></div>{right}
  </div>);
}

/* ===== App shell ===== */
function AppShell({ tab, setTab, report, setReport, ledgers, vouchers, balances, todayStats, addVoucher, updateVoucher, deleteVoucher, alterLedger, deleteLedger, importTallyMasters, bizName, plans, updatePlan, deletePlan, sprout, setSettings, settings, cfg, openSettings }) {
  const sproutDot = sprout.admin ? sproutWaiting(sprout.reqs) > 0 : sproutUnseen(sprout.reqs, settings.sproutSeen) > 0;
  return (
    <div className="flex flex-col min-h-[660px]">
      <div className="flex-1 overflow-y-auto">
        {report === "pl" ? <ProfitLoss ledgers={ledgers} vouchers={vouchers} cfg={cfg} onBack={()=>setReport(null)} />
          : report === "bs" ? <BalanceSheet ledgers={ledgers} vouchers={vouchers} onBack={()=>setReport(null)} />
          : report === "tb" ? <TrialBalance ledgers={ledgers} vouchers={vouchers} onBack={()=>setReport(null)} />
          : report === "rnp" ? <ReceiptsPayments ledgers={ledgers} vouchers={vouchers} onBack={()=>setReport(null)} />
          : report === "export" ? <ExportTally ledgers={ledgers} vouchers={vouchers} importTallyMasters={importTallyMasters} onBack={()=>setReport(null)} />
          : report === "out" ? <Outstanding ledgers={ledgers} vouchers={vouchers} balances={balances} onBack={()=>setReport(null)} />
          : report === "audit" ? <AuditTrail vouchers={vouchers} onBack={()=>setReport(null)} />
          : tab === "speak" ? <Speak todayStats={todayStats} addVoucher={addVoucher} deleteVoucher={deleteVoucher} cfg={cfg} settings={settings} openSettings={openSettings} ledgers={ledgers} vouchers={vouchers} bizName={bizName} />
          : tab === "ledgers" ? <Ledgers ledgers={ledgers} balances={balances} vouchers={vouchers} onAlter={alterLedger} onDelete={deleteLedger} />
          : tab === "daybook" ? <DayBook vouchers={vouchers} onUpdate={updateVoucher} onDelete={deleteVoucher} bizName={bizName} />
          : tab === "sprout" ? <SeedToSprout settings={settings} setSettings={setSettings} plans={plans} onUpdate={updatePlan} onDelete={deletePlan} openSettings={openSettings} sprout={sprout} />
          : <Reports setReport={setReport} settings={settings} cfg={cfg} />}
      </div>
      <Nav tab={tab} setTab={setTab} report={report} dot={sproutDot ? "sprout" : ""} />
    </div>
  );
}

function Nav({ tab, setTab, report, dot }) {
  const items = [
    { id:"speak", label:"Speak", icon:<path d="M3 12h7l2-4 3 8 2-4h4"/> },
    { id:"ledgers", label:"Ledgers", icon:<><path d="M4 4h12a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2Z"/><path d="M8 8h6M8 12h6"/></> },
    { id:"daybook", label:"Day Book", icon:<><rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="13" width="16" height="7" rx="1"/></> },
    { id:"reports", label:"Reports", icon:<path d="M6 20v-7M12 20V6M18 20v-10"/> },
    { id:"sprout", label:"Sprout", icon:<><path d="M12 21v-9"/><path d="M12 12c0-3.5-2.5-6-7-6 0 3.5 2.5 6 7 6Z"/><path d="M12 15c0-3 2-5 6-5 0 3-2 5-6 5Z"/></> },
  ];
  const active = (id) => !report && tab === id;
  return (<div className="flex bg-white border-t px-2 pt-1.5 pb-2 shrink-0" style={{ borderColor: HAIR }}>
    {items.map(it=>(<button key={it.id} onClick={()=>setTab(it.id)} className="flex-1 flex flex-col items-center gap-0.5 py-1.5 relative" style={{ color: active(it.id)?BURGUNDY:"var(--kk-muted3)" }}>
      {dot === it.id && <span data-dot={it.id} className="absolute top-1 left-1/2 ml-2 w-2 h-2 rounded-full" style={{ background: GOLD }} />}
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{it.icon}</svg>
      <span className="text-[10px] font-medium">{it.label}</span></button>))}
  </div>);
}

/* ===== Speak ===== */
function Speak({ todayStats, addVoucher, deleteVoucher, cfg, settings, openSettings, ledgers, vouchers, bizName }) {
  const [listening, setListening] = useState(false); const [showEx, setShowEx] = useState(false);
  const [draft, setDraft] = useState(null); const [manual, setManual] = useState(""); const [supported, setSupported] = useState(true);
  const [wakeOn, setWakeOn] = useState(false); const [wakeState, setWakeState] = useState("idle"); // idle|armed|heard|capturing
  const recRef = useRef(null); const wakeRef = useRef(null); const wakeOnRef = useRef(false); const capturingRef = useRef(false);
  const cfgRef = useRef(cfg); useEffect(()=>{ cfgRef.current = cfg; }, [cfg]);
  const [scanning, setScanning] = useState(false); const [scanErr, setScanErr] = useState("");
  const [live, setLive] = useState(false);
  const [clarify, setClarify] = useState(null); // {d, count}
  const [undoId, setUndoId] = useState(null); const undoTimer = useRef(null);
  const [journal, setJournal] = useState(false);
  function savedToast(id){ setUndoId(id); clearTimeout(undoTimer.current); undoTimer.current = setTimeout(()=>setUndoId(null), 6000); }
  function analyze(text){
    let d = postProcess(parseSpeech(text, cfgRef.current), ledgers);
    const issues = validateDraft(d, ledgers);
    if (issues.length) setClarify({ d, count: 0 }); else setDraft(d);
  }
  function answerClarify(issue, answer){
    let d2 = applyAnswer(clarify.d, issue, answer, cfgRef.current);
    d2 = postProcess(d2, ledgers);
    const count = clarify.count + 1;
    const issues = validateDraft(d2, ledgers);
    if (!issues.length || count >= 2 || d2.forceReview) { setClarify(null); setDraft(d2); }
    else setClarify({ d: d2, count });
  }
  const fileRef = useRef(null);
  const SR = (typeof window!=="undefined") && (window.SpeechRecognition||window.webkitSpeechRecognition);
  const isNative = (typeof window!=="undefined") && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  async function nativeCapture(){
    try{
      const { SpeechRecognition: N } = await import("@capacitor-community/speech-recognition");
      const perm = await N.requestPermissions(); if(perm && perm.speechRecognition==="denied"){ setScanErr("Microphone permission denied."); return; }
      setListening(true);
      const res = await N.start({ language: settings.lang||"en-IN", maxResults: 1, partialResults: false, popup: false });
      const text = res && res.matches && res.matches[0];
      handleEntryText(text||"");
    }catch(e){ setListening(false); }
  }
  const WAKE_RE = /hey[\s,]+(ka+r+k?o+n?|car\s?coon|ka+r+\s?ku+n|car\s?kun)/i; // "hey kaarkun" + common mishears (also the old spelling)

  function handleEntryText(text){
    capturingRef.current=false; setListening(false); setWakeState(wakeOnRef.current?"armed":"idle");
    const tx=(text||"").trim(); if(tx){ setManual(tx); analyze(tx); }
  }
  function startCapture(){ if(!recRef.current) return; try{ capturingRef.current=true; setListening(true); recRef.current.start(); }catch(e){} }
  function stopWake(updateState=true){ try{ wakeRef.current && wakeRef.current.stop(); }catch(e){} if(updateState) setWakeState("idle"); }
  function startWake(){
    if(!SR){ setSupported(false); return; }
    try{
      const w=new SR(); w.lang=settings.lang||"en-IN"; w.continuous=true; w.interimResults=true;
      w.onresult=(e)=>{ if(capturingRef.current) return;
        let txt=""; for(let i=e.resultIndex;i<e.results.length;i++){ txt+=e.results[i][0].transcript+" "; }
        const m=txt.match(WAKE_RE);
        if(m){ const after=txt.slice(txt.toLowerCase().indexOf(m[0].toLowerCase())+m[0].length).trim();
          stopWake(false); setWakeState("heard");
          if(after && /\d/.test(after)) setTimeout(()=>handleEntryText(after),200);
          else { setWakeState("capturing"); setTimeout(startCapture,280); }
        }
      };
      w.onerror=()=>{};
      w.onend=()=>{ if(wakeOnRef.current && !capturingRef.current){ try{ w.start(); }catch(e){} } };
      wakeRef.current=w; w.start(); setWakeState("armed");
    }catch(e){ setSupported(false); }
  }
  function toggleWake(){ if(!supported) return; const next=!wakeOn; setWakeOn(next); wakeOnRef.current=next; if(next) startWake(); else stopWake(true); }

  useEffect(() => {
    if (!SR) { if(!isNative) setSupported(false); return; }
    const r = new SR(); r.lang = settings.lang||"en-IN"; r.interimResults=false; r.maxAlternatives=1;
    r.onresult = (e)=>{ handleEntryText(e.results[0][0].transcript); };
    r.onerror = ()=>{ setListening(false); capturingRef.current=false;
      if(wakeOnRef.current){ setWakeState("armed"); setTimeout(()=>{ try{ wakeRef.current?wakeRef.current.start():startWake(); }catch(e){} },300); } else setWakeState("idle"); };
    r.onend = ()=>{ setListening(false); };
    recRef.current = r;
    return ()=>{ try{ r.abort(); }catch(e){} };
  }, [SR, settings.lang]);

  useEffect(()=>{
    if(!draft && wakeOnRef.current && !capturingRef.current){ const id=setTimeout(()=>{ try{ wakeRef.current?wakeRef.current.start():startWake(); }catch(e){} },350); return ()=>clearTimeout(id); }
    if(draft){ try{ wakeRef.current && wakeRef.current.stop(); }catch(e){} }
  }, [draft]);
  useEffect(()=>()=>{ wakeOnRef.current=false; try{ wakeRef.current && wakeRef.current.abort(); }catch(e){} }, []);

  function tapMic(){ setShowEx(false); if(isNative){ nativeCapture(); return; } if(!supported) return; stopWake(false); startCapture(); }
  function runManual(){ if(manual.trim()) analyze(manual.trim()); }
  function openCamera(){ setShowEx(false); setScanErr(""); if(fileRef.current) fileRef.current.click(); }
  function openLive(){ setShowEx(false); setScanErr(""); setLive(true); }
  function onLiveDone(f){
    setLive(false);
    const d = postProcess(liveToDraft(f, ledgers, vouchers, settings), ledgers);
    if (validateDraft(d, ledgers).length) setClarify({ d, count: 0 }); else setDraft(d);
  }
  async function onFile(e){
    const f = e.target.files && e.target.files[0]; e.target.value=""; if(!f) return;
    let dataUrl; try{ dataUrl = await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f);}); }catch(err){ setScanErr("Couldn't read that image."); return; }
    setScanErr(""); setScanning(true);
    try{ const dr = await scanDocument(dataUrl, f.type||"image/jpeg", cfgRef.current, settings.scanKey); setScanning(false); setDraft(dr); }
    catch(err){ setScanning(false); setScanErr(settings.scanKey ? "Couldn't scan that — try a sharper, well-lit photo, or type the entry." : "Scanning needs an AI key here — add one in Settings → AI key, or type the entry."); }
  }
  const getAlerts = (d, date) => computeAlerts(d, date, { ledgers, vouchers, settings });
  if (draft) return <Review draft={draft} heard={manual} getAlerts={getAlerts} settings={settings} banks={ledgers.filter(l=>l.group==="Bank Accounts")} onCancel={()=>{setDraft(null);setManual("");}} onSave={(d)=>{const id=addVoucher(d);setDraft(null);setManual("");savedToast(id);}} />;
  const examples = [
    ["Paid 1,200 to Sharma Stationers for office supplies","Payment · Expense"],
    ["Bought laptop 55,000 by SBI bank","Payment · Fixed Asset"],
    [`Received 12,000 from Janani as ${cfg.income.toLowerCase()}`,"Receipt · Income"],
    ["Cash sales 5,000","Sales"],
  ];
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Kaarkun" right={<div className="flex items-center gap-2">
        <span className="text-[11px] font-semibold px-2.5 py-1.5 rounded-full" style={{background:TINT,color:BURGUNDY}}>{cfg.label}</span>
        <button onClick={openSettings} className="text-stone-400"><Settings size={20}/></button>
      </div>} />
      <div className="px-4">
        <div className="bg-white border rounded-2xl px-4 py-3.5 flex justify-between items-end" style={{borderColor:HAIR}}>
          <div><div className="text-[11px] text-stone-500">Paid today</div><div className="text-[22px]"><Money n={todayStats.spent} kind="e"/></div></div>
          <div className="text-right"><div className="text-[11px] text-stone-500">Received</div><div className="text-[22px]"><Money n={todayStats.recv} kind="i"/></div></div>
        </div>
      </div>
      <div className="flex flex-col items-center pt-7 pb-4">
        <button onClick={tapMic} style={{background:BURGUNDY,boxShadow:"0 12px 30px -8px var(--kk-glow)"}} className="w-[104px] h-[104px] rounded-full grid place-items-center text-white relative active:scale-95 transition">
          {(listening || wakeState==="armed" || wakeState==="heard" || wakeState==="capturing") && <span style={{borderColor:GOLD}} className="absolute -inset-2 rounded-full border-2 animate-ping"/>}
          <Mic size={40}/>
        </button>
        <div className="mt-4 font-bold text-[16px]">{listening?"Listening…":wakeState==="heard"?"Heard you!":wakeState==="capturing"?"Go ahead…":wakeOn?"Say “Hey Kaarkun”":"Tap & speak"}</div>
        <div className="text-stone-500 text-xs mt-1">{!supported?"voice not available here — type below":wakeOn?"wake word on — or just tap":'tap the mic, or turn on “Hey Kaarkun”'}</div>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={onFile} className="hidden" />
        <div className="mt-3 flex items-center gap-2">
          <button onClick={openLive} className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold active:scale-[.98] transition" style={{background:BURGUNDY,color:"#fff",boxShadow:"0 8px 20px -8px var(--kk-glow)"}}>
            <ScanLine size={18}/> Live scan
          </button>
          <button onClick={openCamera} className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold active:scale-[.98] transition" style={{background:TINT,color:BURGUNDY}}>
            <Camera size={18}/> Photo scan
          </button>
        </div>
        <div className="text-stone-400 text-[10.5px] mt-1.5 text-center px-6 leading-snug">Live scan reads on this phone, no photo · Photo scan uses your AI key</div>
        <div className="flex flex-col items-center gap-2 mt-2">
          <button onClick={toggleWake} disabled={!SR} style={{background:wakeOn?BURGUNDY:TINT,color:wakeOn?"#fff":BURGUNDY,opacity:SR?1:.5}} className="text-xs font-semibold px-3.5 py-2 rounded-full flex items-center gap-2">
            <span className="relative flex h-2 w-2">{wakeOn && <span style={{background:GOLD}} className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"/>}<span style={{background:wakeOn?GOLD:BURGUNDY}} className="relative inline-flex rounded-full h-2 w-2"/></span>
            {wakeOn?'Listening for “Hey Kaarkun”':(!SR&&isNative)?'“Hey Kaarkun” wake — coming to APK':'Enable “Hey Kaarkun” wake'}
          </button>
          <button onClick={()=>setShowEx(true)} style={{background:TINT,color:BURGUNDY}} className="text-xs font-semibold px-3.5 py-2 rounded-full flex items-center gap-1.5"><Sparkles size={14}/>See example entries</button>
        </div>
      </div>
      <div className="px-4 mt-1">
        <div className="bg-white border rounded-2xl p-3" style={{borderColor:HAIR}}>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-semibold text-stone-500">Or type an entry</p>
            <button onClick={()=>setJournal(true)} className="text-[11px] font-semibold" style={{color:BURGUNDY}}>✍️ Manual journal</button>
          </div>
          <div className="flex gap-2">
            <input value={manual} onChange={e=>setManual(e.target.value)} onKeyDown={e=>e.key==="Enter"&&runManual()} placeholder="e.g. Paid 500 cash for tea" className="flex-1 outline-none text-sm border rounded-lg px-3 py-2.5" style={{borderColor:HAIR}} />
            <button onClick={runManual} style={{background:BURGUNDY}} className="text-white rounded-lg px-3.5 grid place-items-center"><ArrowRight size={18}/></button>
          </div>
        </div>
      </div>
      {showEx && (<>
        <div onClick={()=>setShowEx(false)} style={{background:"rgba(36,19,24,.35)"}} className="absolute inset-0 z-10"/>
        <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-4 pb-6 z-20" style={{boxShadow:"0 -20px 40px -20px rgba(0,0,0,.4)"}}>
          <div className="w-9 h-1 rounded-full mx-auto mb-3" style={{background:HAIR}}/>
          <h3 className="text-[17px] font-bold mb-0.5">Try saying…</h3>
          <p className="text-stone-500 text-xs mb-3">Kaarkun detects whether it's an expense, an asset, or income.</p>
          {examples.map(([q,sub],i)=>(<button key={i} onClick={()=>{setManual(q);analyze(q);setShowEx(false);}} style={{background:PAPER}} className="w-full text-left rounded-xl px-3 py-2.5 mb-1.5 flex gap-2.5 items-start">
            <span style={{color:GOLD}} className="font-bold">“</span><span className="text-[12.5px] leading-snug">{q}<span className="block text-[11px] text-stone-400 mt-0.5">{sub}</span></span>
          </button>))}
          <button onClick={tapMic} style={{background:BURGUNDY}} className="w-full text-white rounded-xl py-3 font-semibold text-sm mt-2 flex items-center justify-center gap-2"><Mic size={17}/>Start speaking</button>
        </div>
      </>)}
      {undoId && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-24 bg-stone-900 text-white text-xs pl-4 pr-2 py-2 rounded-full z-30 flex items-center gap-3">
          Voucher saved
          <button onClick={()=>{deleteVoucher(undoId);setUndoId(null);}} className="font-bold px-3 py-1.5 rounded-full" style={{background:GOLD,color:"#3a2a08"}}>UNDO</button>
        </div>
      )}
      {journal && <VoucherEditSheet v={{ id:null, date: todayISO(), type: "Journal", narration: "", entries: [{ledger:"",side:"dr",amount:0},{ledger:"",side:"cr",amount:0}] }}
        onClose={()=>setJournal(false)}
        onSave={(nv)=>{ const id=addVoucher({ ...nv, party:"", amount:nv.entries[0]?.amount||0 }); setJournal(false); savedToast(id); }}
        onDelete={()=>setJournal(false)} bizName={bizName} />}
      {clarify && <ClarifySheet clarify={clarify} ledgers={ledgers} onAnswer={answerClarify} onSkip={()=>{ setDraft(clarify.d); setClarify(null); }} onCancel={()=>setClarify(null)} />}
      {scanning && (
        <div style={{background:"rgba(36,19,24,.55)"}} className="absolute inset-0 z-30 flex flex-col items-center justify-center text-white">
          <div className="w-12 h-12 rounded-full border-2 border-white/30 border-t-white animate-spin mb-4"/>
          <div className="font-semibold">Scanning document…</div>
          <div className="text-white/70 text-xs mt-1">Reading amount, party, date &amp; GST</div>
        </div>
      )}
      {live && <LiveScan ledgers={ledgers} onDone={onLiveDone} onClose={()=>setLive(false)} />}
      {scanErr && <div className="absolute left-1/2 -translate-x-1/2 bottom-24 bg-stone-900 text-white text-[11px] px-4 py-2.5 rounded-2xl z-30 text-center max-w-[85%] leading-snug">{scanErr}</div>}
    </div>
  );
}

/* ===== LiveScan: the camera view (spec 4.6). Frames are read in memory and dropped; no photo is kept, nothing is sent. ===== */
function LiveScan({ ledgers, onDone, onClose }) {
  const videoRef = useRef(null); const streamRef = useRef(null); const canvasRef = useRef(null);
  const stRef = useRef(liveNew()); const busyRef = useRef(false); const overRef = useRef(false);
  const dirRef = useRef("purchase"); const toolsRef = useRef({});
  const [dir, setDirState] = useState("purchase");
  const [best, setBest] = useState(null); const [phase, setPhase] = useState("starting");
  const [err, setErr] = useState(""); const [note, setNote] = useState(""); const [torch, setTorch] = useState(null);
  const isNative = (typeof window !== "undefined") && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  // window.__kaarkunOcr lets the automated tests stand in for the phone's text reader; nothing sets it in the app.
  const canText = !!isNative || (typeof window !== "undefined" && typeof window.__kaarkunOcr === "function");
  const finish = (b) => { if (overRef.current) return; overRef.current = true; onDone(b); };
  const setDir = (v) => {
    if (v === dirRef.current) return;
    const st = stRef.current; st.v.party = {}; st.partyShow = {}; st.strongParty = "";
    dirRef.current = v; setDirState(v); setBest(liveBest(st, v, ledgers, Date.now()));
  };
  async function toggleTorch() {
    const track = streamRef.current && streamRef.current.getVideoTracks()[0]; if (!track) return;
    try { await track.applyConstraints({ advanced: [{ torch: !torch }] }); setTorch(!torch); } catch (e) { setTorch(null); }
  }
  useEffect(() => {
    let timer = null, readyAt = 0, alive = true;
    async function readQr(canvas, ctx) {
      const T = toolsRef.current;
      if (!T.noBD && typeof window.BarcodeDetector === "function") {
        try { if (!T.bd) T.bd = new window.BarcodeDetector({ formats: ["qr_code"] }); const codes = await T.bd.detect(canvas); return codes.map(c => c.rawValue).filter(Boolean); }
        catch (e) { T.noBD = true; }
      }
      if (!T.jsqr) { const m = await import("jsqr"); T.jsqr = typeof m.default === "function" ? m.default : m.default.default; }
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const r = T.jsqr(img.data, img.width, img.height, { inversionAttempts: "dontInvert" });
      return r && r.data ? [r.data] : [];
    }
    async function readText(canvas) {
      const T = toolsRef.current; const b64 = canvas.toDataURL("image/jpeg", 0.82).split(",")[1];
      try {
        let res;
        if (typeof window.__kaarkunOcr === "function") res = await window.__kaarkunOcr(b64);
        else {
          if (!T.ocr) T.ocr = (await import("@pantrist/capacitor-plugin-ml-kit-text-recognition")).CapacitorPluginMlKitTextRecognition;
          res = await T.ocr.detectText({ base64Image: b64, rotation: 0 });
        }
        if (T.textDown) { T.textDown = false; setNote(""); }
        return res;
      } catch (e) {
        if (!T.textDown) { T.textDown = true; setNote("Getting the text reader ready. The first use needs internet for a minute."); }
        return null;
      }
    }
    async function tick() {
      const v = videoRef.current;
      if (!alive || overRef.current || busyRef.current || !v || v.readyState < 2 || !v.videoWidth) return;
      busyRef.current = true;
      try {
        const canvas = canvasRef.current || (canvasRef.current = document.createElement("canvas"));
        const scale = Math.min(1, 1920 / Math.max(v.videoWidth, v.videoHeight));
        canvas.width = Math.round(v.videoWidth * scale); canvas.height = Math.round(v.videoHeight * scale);
        const ctx = canvas.getContext("2d", { willReadFrequently: true }); ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
        const st = stRef.current;
        if (!st.qr) { try { for (const raw of await readQr(canvas, ctx)) if (liveAddQr(st, raw, Date.now())) break; } catch (e) { /* no QR this frame */ } }
        if (canText) { const res = await readText(canvas); if (res) liveAdd(st, extractBillFields(res, { today: todayISO(), ledgers, dir: dirRef.current }), Date.now()); }
        if (!alive || overRef.current) return;
        const b = liveBest(st, dirRef.current, ledgers, Date.now()); setBest(b);
        if (b.ready) { if (!readyAt) readyAt = Date.now(); else if (Date.now() - readyAt >= 900) finish(b); } else readyAt = 0;
      } catch (e) { /* a frame that cannot be read is skipped */ }
      finally { busyRef.current = false; }
    }
    (async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("nocamera");
        const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 }, resizeMode: { ideal: "none" } } });
        if (!alive) { stream.getTracks().forEach(t => t.stop()); return; }
        streamRef.current = stream; const v = videoRef.current; v.srcObject = stream; await v.play().catch(() => {});
        const track = stream.getVideoTracks()[0]; const caps = track && track.getCapabilities ? track.getCapabilities() : null;
        if (caps && caps.torch) setTorch(false);
        setPhase("reading"); timer = setInterval(tick, 350);
      } catch (e) {
        setPhase("error");
        setErr(e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "Camera permission was not given. Allow the camera for Kaarkun in the phone's Settings, or use Photo scan."
          : e && (e.name === "NotFoundError" || e.name === "OverconstrainedError") ? "No camera was found on this device. Use Photo scan or type the entry."
          : "Live scan could not start the camera here. Use Photo scan or type the entry.");
      }
    })();
    return () => { alive = false; clearInterval(timer); const s = streamRef.current; if (s) s.getTracks().forEach(t => t.stop()); streamRef.current = null; };
  }, []);
  const b = best || {}; const tax = Math.round((b.cgst || 0) + (b.sgst || 0) + (b.igst || 0));
  const fields = [["Party", b.party || ""], ["GSTIN", b.partyGstin || ""], ["Bill no.", b.billNo || ""], ["Date", b.date ? b.date.split("-").reverse().join("-") : ""],
    ["Amount", b.total ? "\u20B9" + fmtIN(Math.round(b.total)) : ""], ["GST", tax ? "\u20B9" + fmtIN(tax) : ""]];
  const status = phase === "starting" ? "Starting the camera\u2026" : note ? note
    : (b.via === "qr" && !b.party) ? (canText ? "QR read. Hold steady while the name is read." : "QR read. You will be asked for the name once.")
    : !canText ? "This version reads the QR code on GST e-invoices. Printed text is read in the Android app."
    : b.seen ? "Reading\u2026 keep the bill steady. On a long bill, move slowly from top to bottom."
    : "Hold the bill flat and fill the frame. For a GST e-invoice, bring the QR code close.";
  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-black text-white overflow-hidden">
      <video ref={videoRef} playsInline muted autoPlay className="absolute inset-0 w-full h-full object-cover" />
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 pb-3" style={{background:"rgba(0,0,0,.62)"}}>
        <div>
          <div className="font-bold text-[16px] flex items-center gap-2"><ScanLine size={18}/>Live scan</div>
          <div className="text-white/70 text-[11px] mt-0.5">Read on this phone. Nothing is saved or sent.</div>
        </div>
        <div className="flex items-center gap-2">
          {torch !== null && <button aria-label="Torch" onClick={toggleTorch} className="w-9 h-9 rounded-full grid place-items-center" style={torch?{background:GOLD,color:"#3a2a08"}:{background:"rgba(255,255,255,.2)",color:"#fff"}}>{torch?<Flashlight size={17}/>:<FlashlightOff size={17}/>}</button>}
          <button aria-label="Close live scan" onClick={onClose} className="w-9 h-9 rounded-full grid place-items-center" style={{background:"rgba(255,255,255,.2)"}}><X size={18}/></button>
        </div>
      </div>
      <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none">
        {phase === "reading" && <div className="w-[84%] h-[78%] rounded-2xl" style={{border:"2px solid rgba(255,255,255,.8)"}}/>}
      </div>
      <div className="relative z-10 bg-white rounded-t-3xl px-4 pt-3 pb-4" style={{color:INK}}>
        {phase === "error" ? (<>
          <p className="text-[14px] font-bold mb-1">Live scan is not available</p>
          <p className="text-stone-500 text-xs leading-snug mb-3">{err}</p>
          <button onClick={onClose} style={{background:BURGUNDY}} className="w-full text-white rounded-xl py-3 font-semibold text-sm">Close</button>
        </>) : (<>
          <div className="flex items-center gap-1.5 mb-2">
            {[["purchase","Bill received"],["sales","Bill issued"]].map(([k,label]) => (
              <button key={k} onClick={()=>setDir(k)} className="px-3 py-1.5 rounded-full text-[11.5px] font-semibold border"
                style={dir===k?{background:BURGUNDY,color:"#fff",borderColor:BURGUNDY}:{borderColor:HAIR,color:"var(--kk-muted)"}}>{label}</button>
            ))}
            {b.via === "qr" && <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{background:"var(--kk-chip-cr)",color:INC}}><QrCode size={13}/>QR read</span>}
          </div>
          <p className="text-stone-500 text-[11.5px] leading-snug mb-2">{status}</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mb-3">
            {fields.map(([k, v]) => (
              <div key={k} className="flex items-center gap-1.5 min-w-0">
                <span className="w-4 h-4 rounded-full grid place-items-center shrink-0" style={v?{background:INC,color:"#fff"}:{background:"var(--kk-tint2)"}}>{v?<Check size={11}/>:null}</span>
                <span className="text-[11px] text-stone-500 shrink-0">{k}</span>
                <span className="text-[12px] font-semibold truncate">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2.5">
            <button onClick={onClose} className="flex-1 bg-stone-100 rounded-xl py-3 font-semibold text-sm">Cancel</button>
            <button disabled={!b.seen} onClick={()=>finish(liveBest(stRef.current, dirRef.current, ledgers, Date.now()))} style={{background:b.seen?BURGUNDY:"var(--kk-disabled)"}} className="flex-[2] text-white rounded-xl py-3 font-semibold text-sm">Use these details</button>
          </div>
        </>)}
      </div>
    </div>
  );
}

/* ===== ClarifySheet: one-question follow-up (max 2) ===== */
function ClarifySheet({ clarify, ledgers, onAnswer, onSkip, onCancel }) {
  const issues = validateDraft(clarify.d, ledgers);
  const issue = issues[0];
  const [free, setFree] = useState("");
  if (!issue) return null;
  return (<>
    <div onClick={onCancel} style={{background:"rgba(36,19,24,.4)"}} className="absolute inset-0 z-20"/>
    <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-4 pb-6 z-30" style={{boxShadow:"0 -20px 40px -20px rgba(0,0,0,.4)"}}>
      <div className="w-9 h-1 rounded-full mx-auto mb-3" style={{background:HAIR}}/>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mb-1">Quick check {clarify.count+1} of 2</p>
      <h3 className="text-[16px] font-bold mb-1">{issue.q}</h3>
      <p className="text-stone-500 text-[11px] mb-3 leading-snug">{clarify.d.source==="live" ? <>Live scan: {clarify.d.narration}</> : <>Heard: “{clarify.d.narration}”</>}</p>
      {issue.type === "chips" && (
        <div className="flex flex-wrap gap-2 mb-2">
          {issue.chips.map(c => (
            <button key={c} onClick={()=>onAnswer(issue, c)} className="px-3.5 py-2.5 rounded-xl text-[13px] font-semibold border" style={{borderColor:BURGUNDY, color:BURGUNDY, background:SOFT}}>{c}</button>
          ))}
        </div>
      )}
      {(issue.type === "amount" || issue.type === "free" || issue.free) && (
        <div className="flex gap-2 mb-2">
          <input autoFocus={issue.type!=="chips"} value={free} onChange={e=>setFree(e.target.value)} onKeyDown={e=>e.key==="Enter"&&free.trim()&&onAnswer(issue, free.trim())}
            inputMode={issue.type==="amount"?"numeric":"text"} placeholder={issue.type==="amount"?"Amount ₹":"Type your answer…"}
            className="flex-1 outline-none text-sm border rounded-xl px-3 py-3" style={{borderColor:HAIR}} />
          <button onClick={()=>free.trim()&&onAnswer(issue, free.trim())} style={{background:BURGUNDY}} className="text-white rounded-xl px-4 font-semibold text-sm">OK</button>
        </div>
      )}
      <button onClick={onSkip} className="w-full text-stone-400 text-xs py-2.5">Skip — I’ll fix in Review</button>
    </div>
  </>);
}

/* ===== Review ===== */
function Review({ draft, heard, getAlerts, banks = [], settings = {}, onCancel, onSave }) {
  const [d, setD] = useState(draft); const [date, setDate] = useState(draft.date||todayISO());
  const alerts = getAlerts ? getAlerts(d, date) : [];
  const [showAllAlerts, setShowAllAlerts] = useState(false);
  useEffect(() => {
    if (settings.readBack === false || typeof window === "undefined" || !window.speechSynthesis) return;
    try {
      const dr0 = d.entries.find(e=>e.side==="dr"), cr0 = d.entries.find(e=>e.side==="cr");
      const u = new SpeechSynthesisUtterance(`${d.type}. ${Math.round(d.amount)} rupees. ${dr0?.ledger} to ${cr0?.ledger}. Confirm?`);
      u.lang = settings.lang || "en-IN"; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) {}
    return () => { try { window.speechSynthesis.cancel(); } catch (e) {} };
  }, []);
  const gstEligible = settings.gstRegistered && !settings.composition && (d.type === "Sales" || d.type === "Purchase");
  function applyGst(rate, igst) {
    setD(p => { const r = gstSplitEntries(p, rate, igst); return { ...p, ...r, gstFromBill: false }; });
  }
  function cycleMode(){
    const opts = ["Cash", ...banks.map(b=>b.name)];
    const cur = d.entries.find(e=>["Cash-in-Hand","Bank Accounts"].includes(e.group) && e.side===(d.type==="Receipt"?"dr":"cr"));
    if(!cur) return;
    const idx = opts.findIndex(o=>o===cur.ledger);
    const next = opts[(idx+1) % opts.length];
    const grp = next==="Cash" ? "Cash-in-Hand" : "Bank Accounts";
    setD(p=>({ ...p, modeAssumed:false, entries: p.entries.map(e=>e===cur||(e.ledger===cur.ledger&&e.side===cur.side)?{...e,ledger:next,group:grp}:e) }));
  }
  const setAmount = (val)=>{ const amount=parseInt(val.replace(/\D/g,"")||"0",10);
    setD(p=>{ const base={...p,amount};
      if(p.gstFromBill && p.billTax){ const r=gstBillSplit(base,p.billTax); return {...base,...r}; }
      if(p.gstRate){ const r=gstSplitEntries(base,p.gstRate,p.gstIgst); return {...base,...r}; }
      return {...base,entries:p.entries.map(e=>({...e,amount}))}; }); };
  const setLedger = (i,name)=> setD(p=>({...p,entries:p.entries.map((e,idx)=>idx===i?{...e,ledger:name}:e)}));
  const dr=d.entries.find(e=>e.side==="dr"), cr=d.entries.find(e=>e.side==="cr");
  const natColor = d.natureLabel?.includes("Asset") ? "var(--kk-info-fg)" : d.natureLabel?.includes("Income")||d.natureLabel?.includes("Receipt")||d.natureLabel?.includes("Sales") ? INC : d.natureLabel?.includes("Purchase") ? GOLD : EXP;
  return (
    <div className="flex flex-col min-h-[600px]">
      <Header title="Confirm entry" right={<button onClick={onCancel} className="text-stone-400"><X size={20}/></button>} />
      <div className="px-4 flex-1 overflow-y-auto">
        {d.image ? (
          <div className="flex gap-3 mb-3 items-stretch">
            <img src={d.image} alt="scan" className="w-16 h-16 rounded-lg object-cover border shrink-0" style={{borderColor:HAIR}} />
            <div className="rounded-xl px-3 py-2.5 text-xs leading-snug flex-1 flex items-center" style={{background:SOFT,color:BURGUNDY_DK}}>Scanned {d.docLabel||"document"}{heard?` · ${heard}`:""}</div>
          </div>
        ) : d.source === "live" ? (
          <div className="rounded-xl px-3 py-2.5 text-xs leading-snug mb-3 flex items-center gap-2" style={{background:SOFT,color:BURGUNDY_DK}}>
            {d.liveVia==="qr"?<QrCode size={15} className="shrink-0"/>:<ScanLine size={15} className="shrink-0"/>}
            <span>Live scan · {d.liveVia==="qr"?"GST e-invoice QR":"printed bill"}{d.billNo?` · Bill ${d.billNo}`:""}{d.partyGstin?` · ${d.partyGstin}`:""}</span>
          </div>
        ) : (
          <div className="rounded-xl px-3 py-2.5 text-xs leading-snug mb-3" style={{background:SOFT,color:BURGUNDY_DK}}>Heard: <b>“{heard}”</b></div>
        )}
        <div className="flex items-center gap-2 mb-3">
          <span style={{background:BURGUNDY}} className="inline-flex items-center gap-1.5 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full"><Sparkles size={13}/>{d.type}</span>
          {d.natureLabel && <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full" style={{background:"#fff",border:`1px solid ${natColor}`,color:natColor}}>{d.natureLabel.includes("Asset")?<Box size={12}/>:<Tag size={12}/>}{d.natureLabel}</span>}
          {d.modeAssumed && <button onClick={cycleMode} className="inline-flex items-center gap-1 text-[11px] font-semibold px-3 py-1.5 rounded-full" style={{background:"var(--kk-warn-bg)",color:"var(--kk-warn-fg)",border:"1px solid "+GOLD}}>Cash (assumed) · tap to change</button>}
        </div>
        <div className="border rounded-2xl overflow-hidden mb-3" style={{borderColor:HAIR}}>
          {d.entries.map((e,i)=> (<div key={i} className={"flex items-center gap-2.5 px-3 py-3 "+(i<d.entries.length-1?"border-b":"")} style={i<d.entries.length-1?{borderColor:HAIR}:{}}>
            <span style={e.side==="dr"?{background:"var(--kk-chip-dr)",color:EXP}:{background:"var(--kk-chip-cr)",color:INC}} className="w-7 h-7 rounded-lg grid place-items-center text-[11px] font-bold">{e.side==="dr"?"Dr":"Cr"}</span>
            <input value={e.ledger} onChange={ev=>setLedger(i,ev.target.value)} className="flex-1 text-[13px] font-semibold outline-none bg-transparent"/>
            <span className="font-mono font-semibold text-[13.5px]">{Math.round(e.amount).toLocaleString("en-IN")}</span>
          </div>))}
        </div>
        {gstEligible && (
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-[11px] font-semibold text-stone-500">GST:</span>
            {d.billTax && (
              <button onClick={()=>setD(p=>({...p,...gstBillSplit(p,p.billTax)}))} className="px-3 py-1.5 rounded-full text-[12px] font-semibold border"
                style={d.gstFromBill?{background:BURGUNDY,color:"#fff",borderColor:BURGUNDY}:{borderColor:HAIR,color:"var(--kk-muted)",background:"#fff"}}>As on bill</button>
            )}
            {[0,5,18].map(r=>(
              <button key={r} onClick={()=>applyGst(r, d.gstIgst)} className="px-3 py-1.5 rounded-full text-[12px] font-semibold border"
                style={(!d.gstFromBill && (d.gstRate||0)===r)?{background:BURGUNDY,color:"#fff",borderColor:BURGUNDY}:{borderColor:HAIR,color:"var(--kk-muted)",background:"#fff"}}>{r===0?"None":r+"%"}</button>
            ))}
            {(d.gstRate||0)>0 && (
              <button onClick={()=>applyGst(d.gstRate, !d.gstIgst)} className="px-3 py-1.5 rounded-full text-[12px] font-semibold border"
                style={d.gstIgst?{background:GOLD,color:"#3a2a08",borderColor:GOLD}:{borderColor:HAIR,color:"var(--kk-muted)",background:"#fff"}}>{d.gstIgst?"IGST":"CGST+SGST"}</button>
            )}
          </div>
        )}
        {alerts.length > 0 && (
          <div className="mb-3">
            {(showAllAlerts ? alerts : alerts.slice(0,2)).map(a => (
              <div key={a.code} className="flex items-start gap-2 rounded-xl px-3 py-2 mb-1.5 text-[11px] leading-snug" style={{background:a.sev==="red"?"var(--kk-chip-dr)":a.sev==="amb"?"var(--kk-warn-bg)":"var(--kk-info-bg)", color:a.sev==="red"?"var(--kk-red-fg)":a.sev==="amb"?"var(--kk-warn-fg)":"var(--kk-info-fg)"}}>
                <span className="mt-0.5 w-1.5 h-1.5 rounded-full shrink-0" style={{background:a.sev==="red"?"#C0392B":a.sev==="amb"?"#B8860B":"var(--kk-info-fg)"}}/>
                <span>{a.text}{a.ref ? <span className="opacity-70"> — {a.ref}</span> : null}</span>
              </div>
            ))}
            {alerts.length > 2 && !showAllAlerts && (
              <button onClick={()=>setShowAllAlerts(true)} className="text-[11px] font-semibold" style={{color:BURGUNDY}}>+{alerts.length-2} more alert{alerts.length-2>1?"s":""}</button>
            )}
          </div>
        )}
        <Field label="Amount"><input value={d.amount} onChange={e=>setAmount(e.target.value)} inputMode="numeric" className="w-full outline-none bg-transparent font-mono text-lg font-semibold" style={{color:EXP}}/></Field>
        <Field label="Date"><input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full outline-none bg-transparent text-[15px]"/></Field>
        <Field label="Narration"><input value={d.narration} onChange={e=>setD(p=>({...p,narration:e.target.value}))} className="w-full outline-none bg-transparent text-[15px]"/></Field>
      </div>
      <div className="p-4 flex gap-2.5">
        <button onClick={onCancel} className="flex-1 bg-stone-100 rounded-xl py-3.5 font-semibold text-sm">Cancel</button>
        <button onClick={()=>onSave({...d,date})} style={{background:BURGUNDY}} className="flex-[2] text-white rounded-xl py-3.5 font-semibold text-sm active:scale-[.99] transition">Save voucher</button>
      </div>
    </div>
  );
}
function Field({ label, children }) {
  return (<div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">{label}</label><div className="border rounded-xl px-3 py-3 bg-white" style={{borderColor:HAIR}}>{children}</div></div>);
}

/* ===== Ledgers ===== */
function Ledgers({ ledgers, balances, vouchers = [], onAlter, onDelete }) {
  const [q,setQ]=useState("");
  const [edit,setEdit]=useState(null); // {orig, name, group, opening}
  const used = (name)=> vouchers.some(v=>v.entries.some(e=>e.ledger===name));
  const grouped = useMemo(()=>{ const g={}; ledgers.filter(l=>l.name.toLowerCase().includes(q.toLowerCase())||l.group.toLowerCase().includes(q.toLowerCase())).forEach(l=>{(g[l.group]=g[l.group]||[]).push(l);}); return g; },[ledgers,q]);
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Ledgers" />
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="bg-white border rounded-xl px-3 py-2.5 flex items-center gap-2 mb-3 text-sm text-stone-400" style={{borderColor:HAIR}}><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search ledgers / groups" className="flex-1 outline-none text-stone-800"/></div>
        {Object.entries(grouped).map(([g,ls])=>{ const nat=nature(g); const sub=ls.reduce((s,l)=>s+Math.abs(balances[l.name]||0),0);
          return (<div key={g} className="mb-3"><div className="flex justify-between text-[11px] font-semibold text-stone-500 mb-1.5"><span>{g}</span><span className="font-mono">{fmt(sub)}</span></div>
            {ls.map(l=>{ const b=balances[l.name]||0; const display=(nat==="liability"||nat==="income")?-b:b;
              return (<button key={l.name} onClick={()=>setEdit({orig:l.name,name:l.name,group:l.group,opening:String(l.opening||0)})} className="w-full text-left bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center justify-between active:scale-[.995] transition" style={{borderColor:HAIR}}><span className="text-[13px] font-semibold flex items-center gap-2">{l.name}<Pencil size={11} className="text-stone-300"/></span><Money n={display} kind={nat==="expense"?"e":"i"}/></button>);})}
          </div>);})}
      </div>
      {edit && (<>
        <div onClick={()=>setEdit(null)} className="absolute inset-0 z-20" style={{background:"rgba(36,19,24,.4)"}}/>
        <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-4 pb-6 z-30 max-h-[85%] overflow-y-auto" style={{boxShadow:"0 -20px 40px -20px rgba(0,0,0,.4)"}}>
          <div className="w-9 h-1 rounded-full mx-auto mb-3" style={{background:HAIR}}/>
          <h3 className="text-[16px] font-bold mb-3">Alter ledger</h3>
          <div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Ledger name</label>
            <input value={edit.name} onChange={e=>setEdit(p=>({...p,name:e.target.value}))} className="w-full outline-none border rounded-xl px-3 py-3 text-[14px] font-semibold bg-white" style={{borderColor:HAIR}}/></div>
          <div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Under group (Tally Prime)</label>
            <select value={edit.group} onChange={e=>setEdit(p=>({...p,group:e.target.value}))} className="w-full text-sm border rounded-xl px-3 py-3 bg-white" style={{borderColor:HAIR}}>{GROUP_NAMES.map(g=><option key={g}>{g}</option>)}</select></div>
          <div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Opening balance (Dr +, Cr −)</label>
            <input value={edit.opening} onChange={e=>setEdit(p=>({...p,opening:e.target.value.replace(/[^\d.-]/g,"")}))} inputMode="numeric" className="w-full outline-none border rounded-xl px-3 py-3 font-mono text-[15px] bg-white" style={{borderColor:HAIR}}/></div>
          {edit.orig!==edit.name && <p className="text-[11px] text-stone-500 mb-3">Renaming updates all past vouchers using this ledger.</p>}
          <div className="flex gap-2.5">
            <button disabled={used(edit.orig)} onClick={()=>{onDelete(edit.orig);setEdit(null);}} className="flex-1 rounded-xl py-3.5 font-semibold text-sm disabled:opacity-40" style={{background:"var(--kk-chip-dr)",color:EXP}}>{used(edit.orig)?"In use — can’t delete":"Delete"}</button>
            <button onClick={()=>{ if(edit.name.trim()){ onAlter(edit.orig,{name:edit.name.trim(),group:edit.group,opening:parseFloat(edit.opening)||0}); setEdit(null);} }} style={{background:BURGUNDY}} className="flex-[2] text-white rounded-xl py-3.5 font-semibold text-sm">Save</button>
          </div>
        </div>
      </>)}
    </div>
  );
}

/* ===== Day Book ===== */
function DayBook({ vouchers, onUpdate, onDelete, bizName }) {
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState(""); const [tf, setTf] = useState("All");
  const byDate = useMemo(()=>{ const g={};
    [...vouchers]
      .filter(v => tf==="All" || v.type===tf)
      .filter(v => { const hay=(v.narration+" "+(v.party||"")+" "+v.entries.map(e=>e.ledger).join(" ")+" "+(v.entries[0]?.amount||"")).toLowerCase(); return hay.includes(q.toLowerCase()); })
      .sort((a,b)=>b.date.localeCompare(a.date)).forEach(v=>{(g[v.date]=g[v.date]||[]).push(v);});
    return g; },[vouchers,q,tf]);
  const isExp = (t)=>["Payment","Purchase"].includes(t);
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Day Book" />
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="bg-white border rounded-xl px-3 py-2.5 flex items-center gap-2 mb-2 text-sm text-stone-400" style={{borderColor:HAIR}}>
          <Search size={15}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search party, ledger, amount…" className="flex-1 outline-none text-stone-800"/>
        </div>
        <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
          {["All","Payment","Receipt","Sales","Purchase","Contra","Journal"].map(t=>(
            <button key={t} onClick={()=>setTf(t)} className="px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border" style={tf===t?{background:BURGUNDY,color:"#fff",borderColor:BURGUNDY}:{borderColor:HAIR,color:"var(--kk-muted2)",background:"#fff"}}>{t}</button>
          ))}
        </div>
        {Object.entries(byDate).map(([date,vs])=>(<div key={date} className="mb-3"><p className="text-[11px] font-semibold text-stone-500 mb-1.5">{new Date(date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</p>
          {vs.map(v=>{ const dr=v.entries.find(e=>e.side==="dr"),cr=v.entries.find(e=>e.side==="cr");
            return (<button key={v.id} onClick={()=>setEdit(JSON.parse(JSON.stringify(v)))} className="w-full text-left bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center gap-3 active:scale-[.995] transition" style={{borderColor:HAIR}}>
              <span style={isExp(v.type)?{background:"var(--kk-chip-dr)"}:{background:"var(--kk-chip-cr)"}} className="w-9 h-9 rounded-lg grid place-items-center text-base shrink-0">{isExp(v.type)?"⚡":"💰"}</span>
              <div className="flex-1 min-w-0"><b className="text-[13px]">{v.type}</b><div className="text-[11px] text-stone-500 truncate">{dr?.ledger} → {cr?.ledger}</div>{v.narration?<div className="text-[11px] text-stone-400 truncate">{v.narration}</div>:null}
                {v.alerts && v.alerts.length>0 && <div className="text-[10px] truncate mt-0.5 font-medium" style={{color:v.alerts[0].sev==="red"?"#C0392B":v.alerts[0].sev==="amb"?"#B8860B":"var(--kk-info-fg)"}}>⚠ {v.alerts[0].text}{v.alerts.length>1?`  (+${v.alerts.length-1})`:""}</div>}</div>
              <div className="flex flex-col items-end gap-1"><Money n={v.entries[0]?.amount||0} kind={isExp(v.type)?"e":"i"}/><Pencil size={12} className="text-stone-300"/></div></button>);})}
        </div>))}
        {vouchers.length===0 && <p className="text-stone-400 text-xs text-center py-8">No vouchers yet.</p>}
      </div>
      {edit && <VoucherEditSheet v={edit} bizName={bizName} onClose={()=>setEdit(null)} onSave={(nv)=>{onUpdate(nv);setEdit(null);}} onDelete={()=>{onDelete(edit.id);setEdit(null);}} />}
    </div>
  );
}

function VoucherEditSheet({ v, onClose, onSave, onDelete, bizName }) {
  const [d, setD] = useState(v);
  const [confirmDel, setConfirmDel] = useState(false);
  const isNew = !v.id;
  const twoLine = d.entries.length === 2;
  const setAmt = (val)=>{ const a=parseInt(String(val).replace(/\D/g,"")||"0",10); setD(p=>({...p,entries:p.entries.map(e=>({...e,amount:a}))})); };
  const setLgAt = (i,name)=> setD(p=>({...p,entries:p.entries.map((e,j)=>j===i?{...e,ledger:name}:e)}));
  function shareInvoice(){
    const money = d.entries.find(e=>e.side==="dr");
    const base = d.entries.find(e=>e.ledger==="Sales");
    const taxes = d.entries.filter(e=>/CGST|SGST|IGST/.test(e.ledger));
    const lines = [`*${bizName||"Kaarkun"}* — Invoice`, `Date: ${d.date}`, d.party?`To: ${d.party}`:null,
      base?`Taxable value: ₹${Math.round(base.amount).toLocaleString("en-IN")}`:null,
      ...taxes.map(t=>`${t.ledger.replace(/^Output /,"")}: ₹${Math.round(t.amount).toLocaleString("en-IN")}`),
      `*Total: ₹${Math.round(money?.amount||0).toLocaleString("en-IN")}*`, d.narration?`(${d.narration})`:null].filter(Boolean);
    window.open("https://wa.me/?text="+encodeURIComponent(lines.join("\n")), "_blank");
  }
  return (<>
    <div onClick={onClose} className="absolute inset-0 z-20" style={{background:"rgba(36,19,24,.4)"}}/>
    <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-4 pb-6 z-30 max-h-[85%] overflow-y-auto" style={{boxShadow:"0 -20px 40px -20px rgba(0,0,0,.4)"}}>
      <div className="w-9 h-1 rounded-full mx-auto mb-3" style={{background:HAIR}}/>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[16px] font-bold">{isNew ? "New journal entry" : "Edit voucher"}</h3>
        {!isNew && d.type==="Sales" && <button onClick={shareInvoice} className="text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{background:"#E7F7EC",color:"#1B7A60"}}><MessageCircle size={13}/>Share invoice</button>}
      </div>
      <div className="flex gap-2 mb-3">
        <select value={d.type} onChange={e=>setD(p=>({...p,type:e.target.value}))} className="flex-1 text-sm border rounded-xl px-3 py-2.5 bg-white" style={{borderColor:HAIR}}>
          {["Payment","Receipt","Sales","Purchase","Contra","Journal"].map(t=><option key={t}>{t}</option>)}
        </select>
        <input type="date" value={d.date} onChange={e=>setD(p=>({...p,date:e.target.value}))} className="flex-1 text-sm border rounded-xl px-3 py-2.5 bg-white" style={{borderColor:HAIR}}/>
      </div>
      <div className="border rounded-2xl overflow-hidden mb-3" style={{borderColor:HAIR}}>
        {d.entries.map((e,i)=>(
          <div key={i} className={"flex items-center gap-2.5 px-3 py-3 "+(i<d.entries.length-1?"border-b":"")} style={i<d.entries.length-1?{borderColor:HAIR}:{}}>
            <span className="w-7 h-7 rounded-lg grid place-items-center text-[11px] font-bold" style={e.side==="dr"?{background:"var(--kk-chip-dr)",color:EXP}:{background:"var(--kk-chip-cr)",color:INC}}>{e.side==="dr"?"Dr":"Cr"}</span>
            <input value={e.ledger} onChange={ev=>setLgAt(i,ev.target.value)} placeholder={e.side==="dr"?"Debit ledger":"Credit ledger"} className="flex-1 text-[13px] font-semibold outline-none bg-transparent"/>
            <span className="font-mono font-semibold text-[13px]">{Math.round(e.amount).toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>
      {twoLine ? (
        <div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Amount</label>
          <input value={d.entries[0]?.amount||0} onChange={e=>setAmt(e.target.value)} inputMode="numeric" className="w-full outline-none border rounded-xl px-3 py-3 font-mono text-lg font-semibold bg-white" style={{borderColor:HAIR,color:EXP}}/></div>
      ) : (
        <p className="text-[11px] text-stone-400 mb-3">GST voucher — line amounts are fixed; delete and re-enter to change the total.</p>
      )}
      <div className="mb-3"><label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Narration</label>
        <input value={d.narration||""} onChange={e=>setD(p=>({...p,narration:e.target.value}))} className="w-full outline-none border rounded-xl px-3 py-3 text-[14px] bg-white" style={{borderColor:HAIR}}/></div>
      {!isNew && d.log && d.log.length>0 && (
        <div className="mb-3 rounded-xl p-2.5" style={{background:PAPER}}>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-stone-400 mb-1">History</p>
          {d.log.slice(-3).map((l,i)=>(<p key={i} className="text-[10.5px] text-stone-500">{new Date(l.at).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})} · {l.action}{l.note?` — ${l.note}`:""}</p>))}
        </div>
      )}
      <div className="flex gap-2.5">
        {isNew
          ? <button onClick={onClose} className="flex-1 rounded-xl py-3.5 font-semibold text-sm bg-stone-100">Cancel</button>
          : !confirmDel
            ? <button onClick={()=>setConfirmDel(true)} className="flex-1 rounded-xl py-3.5 font-semibold text-sm" style={{background:"var(--kk-chip-dr)",color:EXP}}>Delete</button>
            : <button onClick={onDelete} className="flex-1 rounded-xl py-3.5 font-semibold text-sm text-white" style={{background:EXP}}>Confirm delete?</button>}
        <button onClick={()=>{ if(d.entries.every(e=>e.ledger.trim()) && d.entries[0].amount>0) onSave(d); }} style={{background:BURGUNDY}} className="flex-[2] text-white rounded-xl py-3.5 font-semibold text-sm">{isNew?"Save journal":"Save changes"}</button>
      </div>
    </div>
  </>);
}

/* ===== Seed to Sprout: link to the publisher's server (Firebase) ===== */
/* Nothing here runs, and no Firebase code is even loaded, until the user sends a request or the owner signs in. */
function sproutConfigured() { return !!(FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId); }
const isNativeApp = () => (typeof window !== "undefined") && !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const sproutFail = (code) => Object.assign(new Error(code), { code });
const sproutWait = (p, ms = 20000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(sproutFail("unavailable")), ms))]);
let _fbLink = null;
function fbLink() {
  if (!sproutConfigured()) return Promise.reject(sproutFail("off"));
  if (_fbLink) return _fbLink;
  _fbLink = (async () => {
    let mods;
    try { mods = await Promise.all([import("firebase/app"), import("firebase/auth"), import("firebase/firestore")]); } catch (e) { throw sproutFail("chunk"); }
    const [{ initializeApp }, A, F] = mods;
    const { emulator, ...cfg } = FIREBASE_CONFIG;
    const app = initializeApp(cfg);
    const auth = A.initializeAuth(app, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence] });
    const db = F.getFirestore(app);
    if (emulator) { A.connectAuthEmulator(auth, emulator.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, emulator.host, emulator.port); } // local test set-up only
    await auth.authStateReady();
    return { A, F, auth, db };
  })();
  _fbLink.catch(() => { _fbLink = null; });
  return _fbLink;
}

/* Send one request. The first send also creates this phone's nameless sign-in, which is what ties the answer back to it. */
async function sproutSend(f, lang, knownReqs) {
  const k = await sproutWait(fbLink());
  if (!k.auth.currentUser) await sproutWait(k.A.signInAnonymously(k.auth));
  const u = k.auth.currentUser;
  let reqs = knownReqs;
  if (!reqs) {
    const snap = await sproutWait(k.F.getDocs(k.F.query(k.F.collection(k.db, "sproutRequests"), k.F.where("uid", "==", u.uid))));
    reqs = snap.docs.map(d => normalizeRequest(d.id, d.data(), false)).filter(Boolean);
  }
  const slot = sproutFreeSlot(reqs);
  if (slot < 0) throw sproutFail("full");
  const id = u.uid + "_" + slot;
  const write = k.F.setDoc(k.F.doc(k.db, "sproutRequests", id), { ...buildSproutRequest(u.uid, slot, f, lang, APP_VERSION), createdAt: k.F.serverTimestamp() });
  // No internet: the request stays queued on this phone and goes by itself when the connection is back, so it is not an error.
  const done = await Promise.race([write.then(() => "sent"), new Promise(res => setTimeout(() => res("queued"), 12000))]);
  if (done === "queued") write.catch(() => {});
  return { id, queued: done === "queued" };
}
async function sproutDelete(id) { const k = await sproutWait(fbLink()); await sproutWait(k.F.deleteDoc(k.F.doc(k.db, "sproutRequests", id))); }
async function sproutAnswer(id, text) {
  const k = await sproutWait(fbLink());
  await sproutWait(k.F.updateDoc(k.F.doc(k.db, "sproutRequests", id), { status: "answered", answer: String(text || "").trim().slice(0, SPROUT_ANSWER_MAX), answeredAt: k.F.serverTimestamp() }));
}
/* Owner sign-in. The password is checked by Firebase; whether the account is an owner is decided by the server (a document in /admins), not by this screen. */
async function ownerSignIn(email, password) {
  const k = await sproutWait(fbLink());
  const cred = await sproutWait(k.A.signInWithEmailAndPassword(k.auth, String(email || "").trim(), String(password || "")));
  let ok = false;
  try { ok = (await sproutWait(k.F.getDoc(k.F.doc(k.db, "admins", cred.user.uid)))).exists(); } catch (e) { ok = false; }
  if (!ok) { try { await k.A.signOut(k.auth); } catch (e) {} throw sproutFail("not-owner"); }
  return cred.user.email || "";
}
async function ownerSignOut() { const k = await sproutWait(fbLink()); try { await sproutDropToken(); } catch (e) {} await k.A.signOut(k.auth); }

/* Notifications (phone app only). The address Firebase gives this phone is kept under the signed-in person, so the server knows where to send. */
let _pushToken = "", _pushWired = false;
async function sproutPushApi() {
  if (typeof window !== "undefined" && window.__kaarkunPush) return window.__kaarkunPush; // test hook
  if (!isNativeApp()) return null;
  try { return (await import("@capacitor/push-notifications")).PushNotifications; } catch (e) { return null; }
}
async function sproutPush(ask) {
  if (!sproutConfigured()) return "none";
  try {
    const P = await sproutPushApi(); if (!P) return "none";
    let perm = await P.checkPermissions();
    if (perm.receive !== "granted") {
      if (!ask || perm.receive === "denied") return perm.receive === "denied" ? "denied" : "later";
      perm = await P.requestPermissions();
    }
    if (perm.receive !== "granted") return "denied";
    if (!_pushWired) {
      _pushWired = true;
      await P.addListener("registration", (t) => { _pushToken = (t && t.value) || ""; sproutKeepToken().catch(() => {}); });
      await P.addListener("registrationError", () => {});
      await P.addListener("pushNotificationActionPerformed", () => { try { window.dispatchEvent(new Event("kaarkun:open-sprout")); } catch (e) {} });
    }
    await P.register();
    return "granted";
  } catch (e) { return "none"; }
}
async function sproutKeepToken() {
  if (!_pushToken) return;
  const k = await fbLink(); const u = k.auth.currentUser; if (!u) return;
  const ref = k.F.doc(k.db, "devices", u.uid);
  try { await k.F.setDoc(ref, { tokens: k.F.arrayUnion(_pushToken), updatedAt: k.F.serverTimestamp() }, { merge: true }); }
  catch (e) { await k.F.setDoc(ref, { tokens: [_pushToken], updatedAt: k.F.serverTimestamp() }); } // the list was full of old phones: start it again with this one
}
async function sproutDropToken() {
  if (!_pushToken) return;
  const k = await fbLink(); const u = k.auth.currentUser; if (!u) return;
  await k.F.updateDoc(k.F.doc(k.db, "devices", u.uid), { tokens: k.F.arrayRemove(_pushToken), updatedAt: k.F.serverTimestamp() });
}

/* Live view of the requests: the asker's own, or all of them for the owner. Stays switched off until this phone has used the feature. */
function useSproutLink(enabled) {
  const [st, setSt] = useState({ phase: "idle", uid: "", admin: false, email: "", reqs: [], err: null });
  useEffect(() => {
    if (!enabled) { setSt({ phase: "idle", uid: "", admin: false, email: "", reqs: [], err: null }); return; }
    let dead = false, offAuth = null, offList = null;
    setSt(s => ({ ...s, phase: "connecting", err: null }));
    (async () => {
      try {
        const k = await fbLink(); if (dead) return;
        offAuth = k.A.onAuthStateChanged(k.auth, async (u) => {
          if (offList) { offList(); offList = null; }
          if (dead) return;
          if (!u) { setSt({ phase: "idle", uid: "", admin: false, email: "", reqs: [], err: null }); return; }
          let admin = false;
          if (!u.isAnonymous) { try { admin = (await k.F.getDoc(k.F.doc(k.db, "admins", u.uid))).exists(); } catch (e) { admin = false; } }
          if (dead || k.auth.currentUser !== u) return;
          setSt({ phase: "connecting", uid: u.uid, admin, email: u.email || "", reqs: [], err: null });
          const col = k.F.collection(k.db, "sproutRequests");
          const q = admin ? k.F.query(col, k.F.orderBy("createdAt", "desc"), k.F.limit(300)) : k.F.query(col, k.F.where("uid", "==", u.uid));
          offList = k.F.onSnapshot(q, { includeMetadataChanges: true }, (snap) => {
            const reqs = snap.docs.map(d => normalizeRequest(d.id, d.data({ serverTimestamps: "estimate" }), d.metadata.hasPendingWrites)).filter(Boolean);
            setSt(s => ({ ...s, phase: "ready", reqs: sortRequests(reqs, admin), err: null }));
          }, (e) => setSt(s => ({ ...s, phase: "error", err: e })));
          sproutPush(false).then(() => sproutKeepToken()).catch(() => {});
        });
      } catch (e) { if (!dead) setSt(s => ({ ...s, phase: "error", err: e })); }
    })();
    return () => { dead = true; if (offList) offList(); if (offAuth) offAuth(); };
  }, [enabled]);
  return st;
}

/* ===== Seed to Sprout (ask the publisher) ===== */
function SeedToSprout({ settings, setSettings, plans, onUpdate, onDelete, openSettings, sprout }) {
  const [idea, setIdea] = useState("");
  const [form, setForm] = useState(() => ({ state: settings.sproutState || (plans[0] && plans[0].form && plans[0].form.state) || "Karnataka", town: "", org: SPROUT_ORGS[0], turnover: SPROUT_TURNOVER[0], staff: SPROUT_STAFF[0] }));
  const [name, setName] = useState(settings.sproutName || "");
  const [phone, setPhone] = useState(settings.sproutPhone || "");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [openPlanId, setOpenPlanId] = useState(null);
  const [openReqId, setOpenReqId] = useState(null);
  const [listening, setListening] = useState(false);
  const setF = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const flash = (m) => { setNote(m); setTimeout(() => setNote(""), 4200); };
  const on = sproutConfigured();
  const reqs = sprout.reqs || [];
  const seen = settings.sproutSeen || {};
  const openPlan = plans.find(p => p.id === openPlanId);
  const openReq = reqs.find(r => r.id === openReqId);
  const issues = sproutIssues({ idea, name, phone });
  const bad = (k) => tried && issues.includes(k);
  const SR = (typeof window !== "undefined") && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const isNative = isNativeApp();

  useEffect(() => { const h = () => { setOpenPlanId(null); setOpenReqId(null); }; window.addEventListener("kaarkun:open-sprout", h); return () => window.removeEventListener("kaarkun:open-sprout", h); }, []);

  async function send() {
    setTried(true); setErr("");
    if (issues.length || busy || !on) return;
    setBusy(true);
    try {
      const r = await sproutSend({ idea, name, phone, form }, settings.lang, sprout.phase === "ready" ? reqs : null);
      setSettings(s => ({ ...s, sproutUsed: true, sproutName: cleanName(name), sproutPhone: cleanPhone(phone), sproutState: form.state }));
      setIdea(""); setTried(false);
      flash(r.queued ? "No internet just now. The request will go when you are back online — keep the app open." : "Request sent. The answer will come to this screen.");
      sproutPush(true);
    } catch (e) { setErr(sproutSendError(e)); }
    setBusy(false);
  }
  async function removeReq(id) {
    try { await sproutDelete(id); setOpenReqId(null); flash("Request deleted"); } catch (e) { flash(sproutSendError(e)); }
  }
  const markSeen = (r) => { if (r.status === "answered" && seen[r.id] !== r.answeredAt) setSettings(s => ({ ...s, sproutSeen: { ...(s.sproutSeen || {}), [r.id]: r.answeredAt } })); };

  async function dictate() {
    if (listening) return;
    const add = (t) => { if (t) setIdea(p => ((p ? p.trim() + " " : "") + String(t).trim()).slice(0, 600)); };
    if (isNative) {
      try {
        const { SpeechRecognition: N } = await import("@capacitor-community/speech-recognition");
        const perm = await N.requestPermissions(); if (perm && perm.speechRecognition === "denied") return;
        setListening(true);
        const res = await N.start({ language: settings.lang || "en-IN", maxResults: 1, partialResults: false, popup: false });
        add(res && res.matches && res.matches[0]);
      } catch (e) {}
      setListening(false); return;
    }
    if (!SR) return;
    try {
      const r = new SR(); r.lang = settings.lang || "en-IN"; r.interimResults = false; r.maxAlternatives = 1;
      r.onresult = (e) => add(e.results[0][0].transcript);
      r.onerror = () => setListening(false); r.onend = () => setListening(false);
      setListening(true); r.start();
    } catch (e) { setListening(false); }
  }

  if (sprout.admin) return <SproutInbox sprout={sprout} setSettings={setSettings} openSettings={openSettings} />;

  const fieldCls = "w-full text-[13px] border rounded-xl px-2.5 py-2.5 bg-white outline-none";
  const lbl = "text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 block mb-1";
  return (
    <div className="flex flex-col min-h-[600px] relative">
      {openPlan ? (
        <SproutPlan rec={openPlan} onBack={() => setOpenPlanId(null)} onUpdate={onUpdate} onDelete={() => { onDelete(openPlan.id); setOpenPlanId(null); }} />
      ) : openReq ? (
        <SproutRequest r={openReq} onBack={() => setOpenReqId(null)} onSeen={markSeen} onDelete={() => removeReq(openReq.id)} />
      ) : (<>
        <Header title="Seed to Sprout" right={<button onClick={openSettings} className="text-stone-400"><Settings size={19} /></button>} />
        <div className="px-4 flex-1 overflow-y-auto pb-5">
          <div className="rounded-2xl p-3.5 mb-3" style={{ background: SOFT }}>
            <div className="flex items-center gap-2 mb-1"><Sprout size={18} color={BURGUNDY} /><b className="text-[14.5px]">Planning to start something?</b></div>
            <p className="text-[12px] text-stone-500 leading-snug">Tell us what you want to start. A person at {PUBLISHER.name} reads your request and writes back the registrations, approvals, taxes and documents you will need. The answer comes to this screen.</p>
          </div>

          {!on && (
            <div className="rounded-xl p-3 mb-3 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>Requests are not switched on in this copy of the app yet.</div>
          )}

          {on && (<>
            <label className={lbl}>What do you want to start?</label>
            <div className="bg-white border rounded-xl p-3 mb-2" style={{ borderColor: bad("idea") ? EXP : HAIR }}>
              <textarea value={idea} onChange={e => setIdea(e.target.value.slice(0, 600))} rows={3}
                placeholder="e.g. A small restaurant near the bus stand, dine-in and parcel, 4 workers"
                className="w-full outline-none bg-transparent text-[14px] leading-snug resize-none" />
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10.5px] text-stone-400">{idea.length}/600</span>
                {(SR || isNative) && (
                  <button onClick={dictate} className="flex items-center gap-1.5 text-[11.5px] font-semibold px-3 py-1.5 rounded-full"
                    style={listening ? { background: BURGUNDY, color: "#fff" } : { background: TINT, color: BURGUNDY }}>
                    <Mic size={13} />{listening ? "Listening…" : "Speak"}
                  </button>
                )}
              </div>
            </div>
            <div className="flex gap-1.5 mb-3 overflow-x-auto pb-1">
              {SPROUT_EXAMPLES.map(x => (
                <button key={x} onClick={() => setIdea(x)} className="px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border bg-white text-stone-500" style={{ borderColor: HAIR }}>{x}</button>
              ))}
            </div>

            <div className="flex gap-2 mb-2">
              <SproutSel label="State / UT" value={form.state} onChange={v => setF("state", v)} options={IN_STATES} />
              <div className="flex-1 min-w-0">
                <label className={lbl}>Town / city</label>
                <input value={form.town} onChange={e => setF("town", e.target.value.slice(0, 60))} placeholder="Optional" className={fieldCls} style={{ borderColor: HAIR }} />
              </div>
            </div>
            <div className="flex gap-2 mb-2">
              <SproutSel label="Form of organisation" value={form.org} onChange={v => setF("org", v)} options={SPROUT_ORGS} />
            </div>
            <div className="flex gap-2 mb-3">
              <SproutSel label="Yearly turnover" value={form.turnover} onChange={v => setF("turnover", v)} options={SPROUT_TURNOVER} />
              <SproutSel label="People working" value={form.staff} onChange={v => setF("staff", v)} options={SPROUT_STAFF} />
            </div>

            <div className="flex gap-2 mb-1">
              <div className="flex-1 min-w-0">
                <label className={lbl}>Your name</label>
                <input value={name} onChange={e => setName(e.target.value.slice(0, 60))} placeholder="Name" autoComplete="name" className={fieldCls} style={{ borderColor: bad("name") ? EXP : HAIR }} />
              </div>
              <div className="flex-1 min-w-0">
                <label className={lbl}>Mobile number</label>
                <input value={phone} onChange={e => setPhone(e.target.value.replace(/[^\d+ ]/g, "").slice(0, 16))} placeholder="10 digits" inputMode="tel" autoComplete="tel" className={fieldCls} style={{ borderColor: bad("phone") ? EXP : HAIR }} />
              </div>
            </div>
            {tried && issues.length > 0 && (
              <p className="text-[11.5px] mb-2 leading-snug" style={{ color: EXP }}>
                {issues.includes("idea") ? "Write what you want to start. " : ""}{issues.includes("name") ? "Add your name. " : ""}{issues.includes("phone") ? "Mobile number should be 10 digits." : ""}
              </p>
            )}

            <button onClick={send} disabled={busy}
              style={{ background: (tried ? issues.length > 0 : cleanIdea(idea).length < 3) ? "var(--kk-disabled)" : BURGUNDY }}
              className="w-full text-white rounded-xl py-3.5 mt-2 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[.99] transition">
              <Send size={16} />{busy ? "Sending…" : "Send request"}
            </button>
            <p className="text-[10.5px] text-stone-400 mt-2 leading-snug">Your name, mobile number and what you type on this screen are sent to {PUBLISHER.name} so the answer can reach you — never your books. Reply language: {LANG_NAME[settings.lang] || "English"} (change in Settings → Language).</p>

            {err && <div className="mt-3 rounded-xl p-3 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>{err}</div>}
          </>)}

          {on && sprout.phase === "error" && settings.sproutUsed && (
            <div className="mt-4 rounded-xl p-3 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>Couldn't load your requests. Check your internet and open this screen again.</div>
          )}

          {reqs.length > 0 && (<>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1.5">My requests</p>
            {reqs.map(r => {
              const fresh = r.status === "answered" && seen[r.id] !== r.answeredAt;
              return (
                <button key={r.id} onClick={() => setOpenReqId(r.id)} className="w-full text-left bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center gap-3 active:scale-[.995] transition" style={{ borderColor: HAIR }}>
                  <span className="w-9 h-9 rounded-lg grid place-items-center shrink-0" style={{ background: r.status === "answered" ? "var(--kk-chip-cr)" : TINT }}>
                    {r.status === "answered" ? <Check size={17} color={INC} /> : <Clock size={16} color={BURGUNDY} />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <b className="text-[13px] block truncate">{r.idea}</b>
                    <span className="text-[11px] text-stone-500 block truncate">{r.status === "answered" ? "Answered" : r.status === "sending" ? "Sending…" : "Waiting for the answer"}{r.at ? " · " + sproutWhen(r.at) : ""}</span>
                  </div>
                  {fresh && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={{ background: GOLD, color: INK }}>New</span>}
                  <ChevronRight size={18} className="text-stone-300 shrink-0" />
                </button>
              );
            })}
          </>)}

          {plans.length > 0 && (<>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1.5">Earlier plans</p>
            {plans.map(p => (
              <button key={p.id} onClick={() => setOpenPlanId(p.id)} className="w-full text-left bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center gap-3 active:scale-[.995] transition" style={{ borderColor: HAIR }}>
                <span className="w-9 h-9 rounded-lg grid place-items-center shrink-0" style={{ background: TINT }}><Sprout size={17} color={BURGUNDY} /></span>
                <div className="flex-1 min-w-0">
                  <b className="text-[13px] block truncate">{p.plan.title || p.idea}</b>
                  <span className="text-[11px] text-stone-500 block truncate">{p.form.state} · {new Date(p.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}{p.plan.documents.length ? ` · ${(p.ticks || []).length}/${p.plan.documents.length} documents ready` : ""}</span>
                </div>
                <ChevronRight size={18} className="text-stone-300" />
              </button>
            ))}
          </>)}
        </div>
      </>)}
      {note && <div className="absolute left-4 right-4 bottom-6 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-2xl z-40 text-center leading-snug">{note}</div>}
    </div>
  );
}

function SproutAsk({ r, forOwner }) {
  const more = sproutDetails(r);
  return (
    <div className="bg-white border rounded-xl p-3 mb-3" style={{ borderColor: HAIR }}>
      <p className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 mb-1">{forOwner ? "Request" : "Your request"}</p>
      <p className="text-[13.5px] leading-snug whitespace-pre-wrap break-words">{r.idea}</p>
      <p className="text-[11.5px] text-stone-500 mt-2 leading-snug">{r.state}{r.town ? ", " + r.town : ""}{more.length ? " · " + more.join(" · ") : ""}</p>
      <p className="text-[11px] text-stone-400 mt-1">{r.status === "sending" ? "Sending…" : "Sent " + sproutWhen(r.at)}</p>
    </div>
  );
}

/* One request as its asker sees it */
function SproutRequest({ r, onBack, onSeen, onDelete }) {
  const [confirmDel, setConfirmDel] = useState(false);
  const [note, setNote] = useState("");
  const flash = (m) => { setNote(m); setTimeout(() => setNote(""), 2200); };
  useEffect(() => { onSeen(r); }, [r.id, r.answeredAt]);
  const copy = async () => { try { await navigator.clipboard.writeText(requestToText(r, false)); flash("Copied"); } catch (e) { flash("Couldn't copy on this device"); } };
  const whatsapp = () => window.open("https://wa.me/?text=" + encodeURIComponent(requestToText(r, false)), "_blank");
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Seed to Sprout" right={<button onClick={onBack} className="text-stone-400"><X size={20} /></button>} />
      <div className="px-4 flex-1 overflow-y-auto pb-5">
        <SproutAsk r={r} />
        {r.status === "answered" ? (
          <div className="rounded-xl p-3 mb-3 border" style={{ background: SOFT, borderColor: HAIR }}>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1" style={{ color: BURGUNDY }}>Answer from {PUBLISHER.name}</p>
            <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap break-words">{r.answer}</p>
            <p className="text-[11px] text-stone-400 mt-2">{sproutWhen(r.answeredAt)}</p>
          </div>
        ) : (
          <div className="rounded-xl p-3 mb-3 flex gap-2.5 items-start" style={{ background: TINT }}>
            <Clock size={16} color={BURGUNDY} className="mt-0.5 shrink-0" />
            <p className="text-[12.5px] leading-snug">{r.status === "sending" ? "This request has not gone yet. Keep the app open with the internet on." : "Waiting for the answer. You will see it here, and get a notification if notifications are allowed."}</p>
          </div>
        )}
        {r.status === "answered" && (<>
          <p className="text-[10.5px] text-stone-400 leading-snug mb-3">General guidance for a first picture. Fees, limits and rules change — confirm with your CA before you act.</p>
          <div className="flex gap-2 mb-2">
            <button onClick={whatsapp} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5" style={{ background: TINT, color: BURGUNDY }}><MessageCircle size={15} />WhatsApp</button>
            <button onClick={copy} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5 bg-white border text-stone-600" style={{ borderColor: HAIR }}><Copy size={15} />Copy</button>
          </div>
        </>)}
        {!confirmDel
          ? <button onClick={() => setConfirmDel(true)} className="w-full rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5" style={{ background: "var(--kk-chip-dr)", color: EXP }}><Trash2 size={14} />Delete this request</button>
          : <button onClick={onDelete} className="w-full rounded-xl py-3 font-semibold text-xs text-white" style={{ background: EXP }}>Delete from this phone and the server?</button>}
      </div>
      {note && <div className="absolute left-1/2 -translate-x-1/2 bottom-6 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-40">{note}</div>}
    </div>
  );
}

/* ===== Owner's inbox: every request, and the box to answer it ===== */
function SproutInbox({ sprout, setSettings, openSettings }) {
  const [show, setShow] = useState("waiting");
  const [openId, setOpenId] = useState(null);
  const [note, setNote] = useState("");
  const flash = (m) => { setNote(m); setTimeout(() => setNote(""), 2600); };
  const reqs = sprout.reqs || [];
  const waiting = reqs.filter(r => r.status !== "answered"), answered = reqs.filter(r => r.status === "answered");
  const list = show === "waiting" ? waiting : answered;
  const open = reqs.find(r => r.id === openId);
  useEffect(() => { const h = () => { setOpenId(null); setShow("waiting"); }; window.addEventListener("kaarkun:open-sprout", h); return () => window.removeEventListener("kaarkun:open-sprout", h); }, []);
  async function signOut() { try { await ownerSignOut(); } catch (e) {} setSettings(s => ({ ...s, sproutOwner: false })); }
  if (open) return <SproutReply r={open} onBack={() => setOpenId(null)} onDone={(m) => { setOpenId(null); flash(m); }} />;
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Requests inbox" right={<button onClick={openSettings} className="text-stone-400"><Settings size={19} /></button>} />
      <div className="px-4 flex-1 overflow-y-auto pb-5">
        <div className="rounded-xl px-3 py-2.5 mb-3 flex items-center gap-2" style={{ background: SOFT }}>
          <Lock size={14} color={BURGUNDY} className="shrink-0" />
          <span className="text-[11.5px] text-stone-500 flex-1 min-w-0 truncate">Owner mode · {sprout.email}</span>
          <button onClick={signOut} className="text-[11.5px] font-semibold flex items-center gap-1 shrink-0" style={{ color: BURGUNDY }}><LogOut size={13} />Sign out</button>
        </div>
        <div className="flex gap-2 mb-3">
          {[["waiting", "Waiting", waiting.length], ["answered", "Answered", answered.length]].map(([id, label, n]) => (
            <button key={id} onClick={() => setShow(id)} className={"flex-1 rounded-xl py-2.5 text-[12.5px] font-semibold border " + (show === id ? "text-white" : "bg-white text-stone-500")}
              style={show === id ? { background: BURGUNDY, borderColor: BURGUNDY } : { borderColor: HAIR }}>{label} ({n})</button>
          ))}
        </div>
        {sprout.phase === "connecting" && <p className="text-[12px] text-stone-400 text-center py-6">Loading…</p>}
        {sprout.phase === "error" && <div className="rounded-xl p-3 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>Couldn't load the requests. Check your internet and open this screen again.</div>}
        {sprout.phase === "ready" && list.length === 0 && <p className="text-[12px] text-stone-400 text-center py-8">{show === "waiting" ? "No request is waiting." : "No answered request yet."}</p>}
        {list.map(r => (
          <button key={r.id} onClick={() => setOpenId(r.id)} className="w-full text-left bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center gap-3 active:scale-[.995] transition" style={{ borderColor: HAIR }}>
            <span className="w-9 h-9 rounded-lg grid place-items-center shrink-0" style={{ background: r.status === "answered" ? "var(--kk-chip-cr)" : TINT }}>
              {r.status === "answered" ? <Check size={17} color={INC} /> : <Inbox size={16} color={BURGUNDY} />}
            </span>
            <div className="flex-1 min-w-0">
              <b className="text-[13px] block truncate">{r.name} · {r.idea}</b>
              <span className="text-[11px] text-stone-500 block truncate">{r.state}{r.town ? ", " + r.town : ""} · {sproutWhen(r.at)}</span>
            </div>
            <ChevronRight size={18} className="text-stone-300 shrink-0" />
          </button>
        ))}
      </div>
      {note && <div className="absolute left-1/2 -translate-x-1/2 bottom-6 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-40 whitespace-nowrap">{note}</div>}
    </div>
  );
}

function SproutReply({ r, onBack, onDone }) {
  const [text, setText] = useState(r.answer || "");
  const [editing, setEditing] = useState(r.status !== "answered");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);
  const [note, setNote] = useState("");
  const flash = (m) => { setNote(m); setTimeout(() => setNote(""), 2200); };
  const ready = text.trim().length > 0 && !busy;
  async function save() {
    if (!ready) return;
    setBusy(true); setErr("");
    try { await sproutAnswer(r.id, text); onDone("Answer sent to " + r.name); } catch (e) { setErr(sproutSendError(e)); setBusy(false); }
  }
  async function remove() { try { await sproutDelete(r.id); onDone("Request deleted"); } catch (e) { setErr(sproutSendError(e)); } }
  const copy = async () => { try { await navigator.clipboard.writeText(requestToText(r, true)); flash("Copied"); } catch (e) { flash("Couldn't copy on this device"); } };
  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Request" right={<button onClick={onBack} className="text-stone-400"><X size={20} /></button>} />
      <div className="px-4 flex-1 overflow-y-auto pb-5">
        <div className="bg-white border rounded-xl p-3 mb-2 flex items-center gap-2" style={{ borderColor: HAIR }}>
          <span className="w-9 h-9 rounded-full grid place-items-center shrink-0" style={{ background: TINT }}><User size={16} color={BURGUNDY} /></span>
          <div className="flex-1 min-w-0">
            <b className="text-[13.5px] block truncate">{r.name}</b>
            <span className="text-[11.5px] text-stone-500 block">{r.phone} · wants the answer in {LANG_NAME[r.lang] || "English"}</span>
          </div>
          <a href={"tel:+91" + r.phone} className="w-9 h-9 rounded-full grid place-items-center shrink-0" style={{ background: TINT }} aria-label="Call"><Phone size={15} color={BURGUNDY} /></a>
          <a href={sproutWaLink(r.phone)} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full grid place-items-center shrink-0" style={{ background: TINT }} aria-label="WhatsApp"><MessageCircle size={15} color={BURGUNDY} /></a>
        </div>
        <SproutAsk r={r} forOwner />

        {editing ? (<>
          <label className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 block mb-1">Your answer</label>
          <div className="bg-white border rounded-xl p-3 mb-2" style={{ borderColor: HAIR }}>
            <textarea value={text} onChange={e => setText(e.target.value.slice(0, SPROUT_ANSWER_MAX))} rows={11}
              placeholder="Registrations, approvals, taxes, documents, likely costs, first steps…"
              className="w-full outline-none bg-transparent text-[13.5px] leading-relaxed resize-none" />
            <div className="text-[10.5px] text-stone-400 mt-1">{text.length}/{SPROUT_ANSWER_MAX}</div>
          </div>
          <button onClick={save} disabled={!ready} style={{ background: ready ? BURGUNDY : "var(--kk-disabled)" }}
            className="w-full text-white rounded-xl py-3.5 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[.99] transition">
            <Send size={16} />{busy ? "Sending…" : r.status === "answered" ? "Send the changed answer" : "Send answer"}
          </button>
          <p className="text-[10.5px] text-stone-400 mt-2 leading-snug">{r.name} gets a notification and reads this in the app.</p>
        </>) : (
          <div className="rounded-xl p-3 mb-2 border" style={{ background: SOFT, borderColor: HAIR }}>
            <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-1" style={{ color: BURGUNDY }}>Your answer · {sproutWhen(r.answeredAt)}</p>
            <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap break-words">{r.answer}</p>
            <button onClick={() => setEditing(true)} className="mt-2 text-[12px] font-semibold flex items-center gap-1" style={{ color: BURGUNDY }}><Pencil size={13} />Change the answer</button>
          </div>
        )}
        {err && <div className="mt-2 rounded-xl p-3 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>{err}</div>}

        <div className="flex gap-2 mt-4">
          <button onClick={copy} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5 bg-white border text-stone-600" style={{ borderColor: HAIR }}><Copy size={15} />Copy</button>
          {!confirmDel
            ? <button onClick={() => setConfirmDel(true)} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5" style={{ background: "var(--kk-chip-dr)", color: EXP }}><Trash2 size={14} />Delete</button>
            : <button onClick={remove} className="flex-1 rounded-xl py-3 font-semibold text-xs text-white" style={{ background: EXP }}>Confirm delete?</button>}
        </div>
      </div>
      {note && <div className="absolute left-1/2 -translate-x-1/2 bottom-6 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-40">{note}</div>}
    </div>
  );
}

/* Owner sign-in. Opened from Settings -> About by tapping the version line seven times. */
function OwnerSheet({ sprout, setSettings, onClose }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function go() {
    if (busy || !email.trim() || !pass) return;
    setBusy(true); setErr("");
    try { await ownerSignIn(email, pass); setSettings(s => ({ ...s, sproutOwner: true })); setPass(""); sproutPush(true); onClose(); }
    catch (e) { setErr(ownerAuthError(e)); setBusy(false); }
  }
  async function out() { setBusy(true); try { await ownerSignOut(); } catch (e) {} setSettings(s => ({ ...s, sproutOwner: false })); setBusy(false); onClose(); }
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center" style={{ background: "rgba(36,19,24,.6)" }} onClick={onClose}>
      <div className="bg-white w-full max-w-[420px] rounded-t-2xl p-5" style={{ color: INK }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-1">
          <b className="text-[15px] flex items-center gap-2"><Lock size={16} color={BURGUNDY} />Owner sign-in</b>
          <button onClick={onClose} className="text-stone-400"><X size={20} /></button>
        </div>
        {!sproutConfigured() ? (
          <p className="text-[12.5px] text-stone-500 leading-snug mt-2">Requests are not switched on in this copy of the app yet.</p>
        ) : sprout.admin ? (<>
          <p className="text-[12.5px] text-stone-500 leading-snug mt-2 mb-4">Signed in as {sprout.email}. The Sprout tab shows the requests inbox on this phone.</p>
          <button onClick={out} disabled={busy} className="w-full rounded-xl py-3 font-semibold text-sm border" style={{ borderColor: HAIR, color: BURGUNDY }}>Sign out</button>
        </>) : (<>
          <p className="text-[12px] text-stone-500 leading-snug mt-1 mb-3">For the publisher only. Signing in turns the Sprout tab on this phone into the requests inbox.</p>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" autoComplete="username" autoCapitalize="none" className="w-full bg-white outline-none text-sm border rounded-lg px-3 py-2.5 mb-2" style={{ borderColor: HAIR }} />
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Password" autoComplete="current-password" onKeyDown={e => { if (e.key === "Enter") go(); }} className="w-full bg-white outline-none text-sm border rounded-lg px-3 py-2.5 mb-3" style={{ borderColor: HAIR }} />
          {err && <p className="text-[12px] mb-3 leading-snug" style={{ color: EXP }}>{err}</p>}
          <button onClick={go} disabled={busy} style={{ background: (email.trim() && pass) ? BURGUNDY : "var(--kk-disabled)" }} className="w-full text-white rounded-xl py-3 font-semibold text-sm">{busy ? "Signing in…" : "Sign in"}</button>
        </>)}
      </div>
    </div>
  );
}

function SproutSel({ label, value, onChange, options }) {
  return (
    <div className="flex-1 min-w-0">
      <label className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 block mb-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full text-[13px] border rounded-xl px-2.5 py-2.5 bg-white outline-none" style={{ borderColor: HAIR }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
function SproutSec({ icon, title, count, children }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-1.5">{icon}<b className="text-[13px]">{title}</b>{count != null && <span className="text-[11px] text-stone-400">({count})</span>}</div>
      {children}
    </div>
  );
}
function SproutRow({ k, v }) {
  return v ? (<div className="flex gap-2 text-[12px] py-1 border-b last:border-b-0" style={{ borderColor: HAIR }}><span className="w-[92px] shrink-0 text-stone-400">{k}</span><span className="flex-1">{v}</span></div>) : null;
}

function SproutPlan({ rec, onBack, onUpdate, onDelete }) {
  const p = rec.plan; const ticks = rec.ticks || [];
  const [openKey, setOpenKey] = useState(p.registrations.length ? "r0" : null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [note, setNote] = useState("");
  const flash = (m) => { setNote(m); setTimeout(() => setNote(""), 2200); };
  const toggleTick = (name) => onUpdate(rec.id, { ticks: ticks.includes(name) ? ticks.filter(n => n !== name) : [...ticks, name] });
  const whatsapp = () => window.open("https://wa.me/?text=" + encodeURIComponent(planToText(rec)), "_blank");
  const copy = async () => { try { await navigator.clipboard.writeText(planToText(rec)); flash("Plan copied"); } catch (e) { flash("Couldn't copy on this device"); } };
  const needStyle = (n) => n === "mandatory" ? { background: "var(--kk-chip-dr)", color: "var(--kk-red-fg)" } : n === "optional" ? { background: "var(--kk-info-bg)", color: "var(--kk-info-fg)" } : { background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" };

  const renderItems = (list, prefix) => list.map((x, i) => {
    const key = prefix + i, isOpen = openKey === key;
    return (
      <div key={key} className="bg-white border rounded-xl mb-1.5 overflow-hidden" style={{ borderColor: HAIR }}>
        <button onClick={() => setOpenKey(isOpen ? null : key)} className="w-full text-left px-3 py-2.5 flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <b className="text-[13px] block leading-snug">{x.name}</b>
            {x.authority && <span className="text-[11px] text-stone-500 block">{x.authority}</span>}
          </div>
          <span className="text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap shrink-0" style={needStyle(x.need)}>{NEED_LABEL[x.need]}</span>
          <ChevronDown size={16} className="text-stone-300 shrink-0 mt-0.5 transition-transform" style={{ transform: isOpen ? "rotate(180deg)" : "none" }} />
        </button>
        {isOpen && (
          <div className="px-3 pb-3">
            <SproutRow k="When" v={x.when} /><SproutRow k="Govt fee" v={x.govtFee} /><SproutRow k="Professional" v={x.profFee} /><SproutRow k="Time" v={x.time} /><SproutRow k="Portal" v={x.portal} />
            {x.documents.length > 0 && (<div className="mt-2">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400 mb-1">Documents</p>
              {x.documents.map((d, j) => <p key={j} className="text-[12px] leading-snug pl-3 relative"><span className="absolute left-0">•</span>{d}</p>)}
            </div>)}
          </div>
        )}
      </div>
    );
  });

  return (
    <div className="flex flex-col min-h-[600px] relative">
      <Header title="Seed to Sprout" right={<button onClick={onBack} className="text-stone-400"><X size={20} /></button>} />
      <div className="px-4 flex-1 overflow-y-auto pb-5">
        <h2 className="text-[19px] font-bold tracking-tight leading-tight">{p.title || rec.idea}</h2>
        <p className="text-[11.5px] text-stone-500 mt-0.5 mb-3">{rec.form.state}{rec.form.town ? ", " + rec.form.town : ""} · {new Date(rec.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>

        {rec.partial && (
          <div className="rounded-xl p-2.5 mb-3 text-[11.5px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>This plan was cut short when it was made, so some sections may be missing. Send a request above for a full answer.</div>
        )}

        {p.summary && (<div className="rounded-2xl p-3.5 mb-4 text-[13px] leading-relaxed" style={{ background: SOFT }}>{p.summary}</div>)}

        {p.structure.recommended && (
          <SproutSec icon={<Landmark size={15} color={BURGUNDY} />} title="Form of organisation">
            <div className="bg-white border rounded-xl p-3" style={{ borderColor: HAIR }}>
              <b className="text-[13px]">{p.structure.recommended}</b>
              {p.structure.why && <p className="text-[12px] text-stone-500 leading-snug mt-0.5">{p.structure.why}</p>}
              {p.structure.alternatives && <p className="text-[11.5px] text-stone-400 leading-snug mt-1.5">Also consider: {p.structure.alternatives}</p>}
            </div>
          </SproutSec>
        )}

        {p.registrations.length > 0 && (<SproutSec icon={<FileText size={15} color={BURGUNDY} />} title="Registrations" count={p.registrations.length}>{renderItems(p.registrations, "r")}</SproutSec>)}
        {p.approvals.length > 0 && (<SproutSec icon={<ShieldCheck size={15} color={BURGUNDY} />} title="Approvals & licences" count={p.approvals.length}>{renderItems(p.approvals, "a")}</SproutSec>)}

        {p.taxes.length > 0 && (
          <SproutSec icon={<Scale size={15} color={BURGUNDY} />} title="Taxes" count={p.taxes.length}>
            {p.taxes.map((t, i) => (
              <div key={i} className="bg-white border rounded-xl px-3 py-2.5 mb-1.5" style={{ borderColor: HAIR }}>
                <b className="text-[13px] block mb-0.5">{t.name}</b>
                <SproutRow k="Applies" v={t.applies} /><SproutRow k="Rate" v={t.rate} /><SproutRow k="Returns" v={t.returns} />
              </div>
            ))}
          </SproutSec>
        )}

        {p.documents.length > 0 && (
          <SproutSec icon={<ListChecks size={15} color={BURGUNDY} />} title="Documents to keep ready" count={`${ticks.length}/${p.documents.length} ready`}>
            <div className="bg-white border rounded-xl overflow-hidden" style={{ borderColor: HAIR }}>
              {p.documents.map((d, i) => { const on = ticks.includes(d.name); return (
                <button key={i} onClick={() => toggleTick(d.name)} className="w-full text-left px-3 py-2.5 flex items-start gap-2.5 border-b last:border-b-0" style={{ borderColor: HAIR }}>
                  <span className="w-[18px] h-[18px] rounded-md border-2 grid place-items-center shrink-0 mt-0.5" style={on ? { background: INC, borderColor: INC } : { borderColor: HAIR }}>{on && <Check size={12} color="#fff" />}</span>
                  <span className="flex-1 min-w-0"><span className="text-[12.5px] font-semibold block leading-snug" style={on ? { textDecoration: "line-through", opacity: .6 } : {}}>{d.name}</span>{d.use && <span className="text-[11px] text-stone-500 block leading-snug">{d.use}</span>}</span>
                </button>
              ); })}
            </div>
          </SproutSec>
        )}

        {(p.costs.items.length > 0 || p.costs.totalRange) && (
          <SproutSec icon={<IndianRupee size={15} color={BURGUNDY} />} title="Likely costs (indicative)">
            <div className="bg-white border rounded-xl overflow-hidden" style={{ borderColor: HAIR }}>
              {p.costs.items.length > 0 && (<div style={{ background: BURGUNDY }} className="text-white px-3 py-2 text-[10.5px] font-semibold flex gap-2"><span className="flex-1">Item</span><span className="w-[84px] text-right">Govt fee</span><span className="w-[84px] text-right">Professional</span></div>)}
              {p.costs.items.map((c, i) => (
                <div key={i} className="px-3 py-2 text-[11.5px] flex gap-2 border-b" style={{ borderColor: HAIR }}><span className="flex-1 min-w-0">{c.item}</span><span className="w-[84px] text-right text-stone-500">{c.govt || "—"}</span><span className="w-[84px] text-right text-stone-500">{c.professional || "—"}</span></div>
              ))}
              {p.costs.totalRange && (<div className="px-3 py-2.5 text-[12.5px] font-bold flex justify-between gap-3" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}><span>One-time setup</span><span className="text-right">{p.costs.totalRange}</span></div>)}
            </div>
            {p.costs.note && <p className="text-[11px] text-stone-400 leading-snug mt-1.5 px-1">{p.costs.note}</p>}
          </SproutSec>
        )}

        {p.firstSteps.length > 0 && (
          <SproutSec icon={<ArrowRight size={15} color={BURGUNDY} />} title="First steps">
            <div className="bg-white border rounded-xl p-3" style={{ borderColor: HAIR }}>
              {p.firstSteps.map((s, i) => (<div key={i} className="flex gap-2.5 py-1 text-[12.5px] leading-snug"><span className="w-5 h-5 rounded-full grid place-items-center text-[10.5px] font-bold shrink-0" style={{ background: TINT, color: BURGUNDY }}>{i + 1}</span><span className="flex-1">{s}</span></div>))}
            </div>
          </SproutSec>
        )}

        {p.cautions.length > 0 && (
          <SproutSec icon={<AlertTriangle size={15} color="var(--kk-warn-fg)" />} title="Watch out">
            {p.cautions.map((c, i) => (<div key={i} className="rounded-xl px-3 py-2 mb-1.5 text-[12px] leading-snug" style={{ background: "var(--kk-warn-bg)", color: "var(--kk-warn-fg)" }}>{c}</div>))}
          </SproutSec>
        )}

        <p className="text-[10.5px] text-stone-400 leading-snug mb-3">Indicative guidance prepared by AI from general knowledge on {new Date(rec.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}. Fees, limits and rules change and differ by locality — confirm with your CA or the department before you pay or file anything.</p>

        <div className="flex gap-2 mb-2">
          <button onClick={whatsapp} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5" style={{ background: TINT, color: BURGUNDY }}><MessageCircle size={15} />WhatsApp</button>
          <button onClick={copy} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5 bg-white border text-stone-600" style={{ borderColor: HAIR }}><Copy size={15} />Copy</button>
        </div>
        <div className="flex gap-2">
          {!confirmDel
            ? <button onClick={() => setConfirmDel(true)} className="flex-1 rounded-xl py-3 font-semibold text-xs flex items-center justify-center gap-1.5" style={{ background: "var(--kk-chip-dr)", color: EXP }}><Trash2 size={14} />Delete</button>
            : <button onClick={onDelete} className="flex-1 rounded-xl py-3 font-semibold text-xs text-white" style={{ background: EXP }}>Confirm delete?</button>}
        </div>
      </div>
      {note && <div className="absolute left-1/2 -translate-x-1/2 bottom-6 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-40">{note}</div>}
    </div>
  );
}

/* ===== Reports menu (mode-aware) ===== */
function Reports({ setReport, settings, cfg }) {
  const Item = ({ icon, title, sub, onClick, gold }) => (
    <button onClick={onClick} style={gold?{borderColor:GOLD,background:"var(--kk-warn-bg)"}:{borderColor:HAIR}} className="w-full bg-white border rounded-xl p-3.5 flex items-center gap-3 mb-2.5 text-left">
      <span style={{background:gold?"#fff":TINT}} className="w-9 h-9 rounded-lg grid place-items-center">{icon}</span>
      <div className="flex-1"><b className="text-[13.5px] block">{title}</b><span className="text-[11px] text-stone-500">{sub}</span></div><ChevronRight size={18} className="text-stone-300"/>
    </button>
  );
  const complete = settings.mode === "complete";
  return (
    <div className="flex flex-col min-h-[600px]">
      <Header title="Reports" />
      <div className="px-4 flex-1 overflow-y-auto">
        {complete ? (<>
          <Item icon={<BarChart3 size={18} color={BURGUNDY}/>} title={cfg.plTitle} sub="Income, expenses & result" onClick={()=>setReport("pl")} />
          <Item icon={<Scale size={18} color={BURGUNDY}/>} title="Balance Sheet" sub="Assets & liabilities" onClick={()=>setReport("bs")} />
          <Item icon={<Layers size={18} color={BURGUNDY}/>} title="Trial Balance" sub="All ledger balances" onClick={()=>setReport("tb")} />
        </>) : (<>
          <Item icon={<ArrowLeftRight size={18} color={BURGUNDY}/>} title="Receipts & Payments" sub="Cash & bank in / out" onClick={()=>setReport("rnp")} />
        </>)}
        <Item icon={<Wallet size={18} color={BURGUNDY}/>} title="Outstanding" sub="Receivables & payables, ageing" onClick={()=>setReport("out")} />
        <Item icon={<BookOpen size={18} color={BURGUNDY}/>} title="Audit trail" sub="Who changed what, when" onClick={()=>setReport("audit")} />
        <Item icon={<Download size={18} color="var(--kk-warn-fg)"/>} title="Export to Tally" sub="XML — masters & vouchers" gold onClick={()=>setReport("export")} />
      </div>
    </div>
  );
}

/* ===== Statement row ===== */
function StmtRow({ label, value, tot, np, sub }) {
  const style = np?{background:"var(--kk-warn-bg)",color:"var(--kk-warn-fg)",fontWeight:700}:tot?{background:SOFT,fontWeight:700}:{};
  return (<div style={style} className={"flex justify-between px-3 py-2 text-[12.5px] border-b "+(sub?"pl-6 text-stone-500":"")} ><span>{label}</span><span className="font-mono">{value}</span></div>);
}
function StmtHead({ left }) { return (<div style={{background:BURGUNDY}} className="text-white px-3 py-2.5 text-[11px] font-semibold flex justify-between"><span>{left}</span><span>₹</span></div>); }
function BackHeader({ title, onBack }) { return <Header title={title} right={<button onClick={onBack} className="text-stone-400"><X size={20}/></button>} />; }

function PeriodBar({ from, setFrom, to, setTo }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="flex-1 bg-white border rounded-xl px-2.5 py-2 flex items-center gap-1.5" style={{borderColor:HAIR}}><Calendar size={13} className="text-stone-400"/><input type="date" value={from} max={to} onChange={e=>setFrom(e.target.value)} className="flex-1 outline-none text-[12px] bg-transparent"/></div>
      <span className="text-stone-400 text-[11px]">to</span>
      <div className="flex-1 bg-white border rounded-xl px-2.5 py-2 flex items-center gap-1.5" style={{borderColor:HAIR}}><Calendar size={13} className="text-stone-400"/><input type="date" value={to} min={from} onChange={e=>setTo(e.target.value)} className="flex-1 outline-none text-[12px] bg-transparent"/></div>
    </div>
  );
}

/* ===== Outstanding (receivables / payables) ===== */
function Outstanding({ ledgers, vouchers, balances, onBack }) {
  const rows = useMemo(()=>{
    const out = [];
    ledgers.filter(l=>["Sundry Debtors","Sundry Creditors"].includes(l.group)).forEach(l=>{
      const b = balances[l.name]||0; if (Math.round(b)===0) return;
      const last = vouchers.filter(v=>v.entries.some(e=>e.ledger===l.name)).map(v=>v.date).sort().pop();
      const days = last ? Math.floor((new Date(todayISO()) - new Date(last)) / 86400000) : null;
      out.push({ name:l.name, group:l.group, amt:Math.abs(b), recv: l.group==="Sundry Debtors", last, days });
    });
    return out.sort((a,b)=>b.amt-a.amt);
  },[ledgers,vouchers,balances]);
  const remind = (r)=> window.open("https://wa.me/?text="+encodeURIComponent(`Namaste ${r.name}, gentle reminder: ₹${r.amt.toLocaleString("en-IN")} is pending${r.last?` (last transaction ${r.last})`:""}. Kindly arrange payment. Thank you!`),"_blank");
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title="Outstanding" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        {["Receivables","Payables"].map(sec=>{
          const list = rows.filter(r=>sec==="Receivables"?r.recv:!r.recv);
          return (
            <div key={sec} className="mb-4">
              <div className="flex justify-between text-[11px] font-semibold text-stone-500 mb-1.5"><span>{sec}</span><span className="font-mono">{fmt(list.reduce((s,r)=>s+r.amt,0))}</span></div>
              {list.length===0 && <p className="text-stone-400 text-xs">Nothing pending.</p>}
              {list.map(r=>(
                <div key={r.name} className="bg-white border rounded-xl px-3 py-3 mb-1.5 flex items-center gap-3" style={{borderColor:HAIR}}>
                  <div className="flex-1 min-w-0"><b className="text-[13px] block truncate">{r.name}</b>
                    <span className="text-[11px]" style={{color: r.days>90?"#C0392B":r.days>45?"#B8860B":"var(--kk-muted2)"}}>{r.days!=null?`${r.days} days since last txn`:"no transactions"}{r.days>45 && !r.recv ? " · MSME 45-day check!" : ""}</span></div>
                  <Money n={r.amt} kind={r.recv?"i":"e"}/>
                  {r.recv && <button onClick={()=>remind(r)} className="w-8 h-8 rounded-lg grid place-items-center shrink-0" style={{background:"#E7F7EC"}}><MessageCircle size={15} color="#25D366"/></button>}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===== Audit trail ===== */
function AuditTrail({ vouchers, onBack }) {
  const events = useMemo(()=>{
    const ev = [];
    vouchers.forEach(v => (v.log||[]).forEach(l => ev.push({ at:l.at, action:l.action, note:l.note, ref:`${v.date} · ${v.type} · ₹${(v.entries[0]?.amount||0).toLocaleString("en-IN")}` })));
    return ev.sort((a,b)=>b.at.localeCompare(a.at));
  },[vouchers]);
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title="Audit trail" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        {events.length===0 && <p className="text-stone-400 text-xs text-center py-8">No activity yet.</p>}
        {events.map((e,i)=>(
          <div key={i} className="bg-white border rounded-xl px-3 py-2.5 mb-1.5" style={{borderColor:HAIR}}>
            <div className="flex justify-between"><b className="text-[12.5px] capitalize">{e.action}</b><span className="text-[10.5px] text-stone-400">{new Date(e.at).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span></div>
            <p className="text-[11px] text-stone-500">{e.ref}{e.note?` — ${e.note}`:""}</p>
          </div>
        ))}
        <p className="text-[10.5px] text-stone-400 text-center py-3">Deleted vouchers are recorded in the company audit log.</p>
      </div>
    </div>
  );
}

/* ===== P&L ===== */
function ProfitLoss({ ledgers, vouchers, cfg, onBack }) {
  const [from, setFrom] = useState(fyStartOf(todayISO()));
  const [to, setTo] = useState(todayISO());
  const { incomes, expenses, incomeTotal, expTotal, np } = useMemo(()=>{
    const flows = flowsBetween(vouchers, from, to);
    const incomes=[],expenses=[]; ledgers.forEach(l=>{ const nat=nature(l.group),b=flows[l.name]||0; if(nat==="income"&&Math.round(b)!==0)incomes.push([l.name,-b]); if(nat==="expense"&&Math.round(b)!==0)expenses.push([l.name,b]); });
    const incomeTotal=incomes.reduce((s,[,x])=>s+x,0), expTotal=expenses.reduce((s,[,x])=>s+x,0); return {incomes,expenses,incomeTotal,expTotal,np:incomeTotal-expTotal};
  },[ledgers,vouchers,from,to]);
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title={cfg.plTitle} onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        <PeriodBar from={from} setFrom={setFrom} to={to} setTo={setTo} />
        <div className="bg-white border rounded-2xl overflow-hidden" style={{borderColor:HAIR}}>
          <StmtHead left="Particulars" />
          <StmtRow label="Income" value="" tot />{incomes.map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)} sub/>)}<StmtRow label="Total Income" value={fmt(incomeTotal)} tot/>
          <StmtRow label="Expenses" value="" tot />{expenses.map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)} sub/>)}<StmtRow label="Total Expenses" value={fmt(expTotal)} tot/>
          <StmtRow label={np>=0?"Surplus / Net Profit":"Deficit / Net Loss"} value={fmt(np)} np/>
        </div>
        <p className="text-[11px] text-stone-400 mt-3 text-center">Built live from your vouchers.</p>
      </div>
    </div>
  );
}

/* ===== Balance Sheet ===== */
function BalanceSheet({ ledgers, vouchers, onBack }) {
  const [asOn, setAsOn] = useState(todayISO());
  const { liab, asset, liabTotal, assetTotal, np } = useMemo(()=>{
    const bal = balancesAsOn(ledgers, vouchers, asOn);
    const liab=[],asset=[]; let inc=0,exp=0;
    ledgers.forEach(l=>{ const nat=nature(l.group),b=bal[l.name]||0; if(nat==="income")inc+=-b; else if(nat==="expense")exp+=b; else if(nat==="asset"){ if(Math.round(b)!==0)asset.push([l.name,b]); } else { if(Math.round(b)!==0)liab.push([l.name,-b]); } });
    const np=inc-exp, assetTotal=asset.reduce((s,[,x])=>s+x,0); let liabTotal=liab.reduce((s,[,x])=>s+x,0)+np; return {liab,asset,liabTotal,assetTotal,np};
  },[ledgers,vouchers,asOn]);
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title="Balance Sheet" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-semibold text-stone-500">As on</span>
          <div className="flex-1 bg-white border rounded-xl px-3 py-2 flex items-center gap-2" style={{borderColor:HAIR}}><Calendar size={14} className="text-stone-400"/><input type="date" value={asOn} onChange={e=>setAsOn(e.target.value)} className="flex-1 outline-none text-[13px] bg-transparent"/></div>
        </div>
        <div className="bg-white border rounded-2xl overflow-hidden mb-3" style={{borderColor:HAIR}}><StmtHead left="Liabilities" />{liab.map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)}/>)}<StmtRow label={np>=0?"Add: Surplus":"Less: Deficit"} value={fmt(np)} sub/><StmtRow label="Total" value={fmt(liabTotal)} tot/></div>
        <div className="bg-white border rounded-2xl overflow-hidden" style={{borderColor:HAIR}}><StmtHead left="Assets" />{asset.map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)}/>)}<StmtRow label="Total" value={fmt(assetTotal)} tot/></div>
        <p className="text-[11px] text-stone-400 mt-3 text-center">{Math.round(liabTotal)===Math.round(assetTotal)?"✓ Both sides tally.":"Difference in suspense."}</p>
      </div>
    </div>
  );
}

/* ===== Trial Balance ===== */
function TrialBalance({ ledgers, vouchers, onBack }) {
  const [asOn, setAsOn] = useState(todayISO());
  const balances = useMemo(()=>balancesAsOn(ledgers, vouchers, asOn), [ledgers, vouchers, asOn]);
  const rows = ledgers.map(l=>({ name:l.name, b:balances[l.name]||0 })).filter(r=>Math.round(r.b)!==0);
  const drTot = rows.filter(r=>r.b>0).reduce((s,r)=>s+r.b,0); const crTot = rows.filter(r=>r.b<0).reduce((s,r)=>s-r.b,0);
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title="Trial Balance" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-semibold text-stone-500">As on</span>
          <div className="flex-1 bg-white border rounded-xl px-3 py-2 flex items-center gap-2" style={{borderColor:HAIR}}><Calendar size={14} className="text-stone-400"/><input type="date" value={asOn} onChange={e=>setAsOn(e.target.value)} className="flex-1 outline-none text-[13px] bg-transparent"/></div>
        </div>
        <div className="bg-white border rounded-2xl overflow-hidden" style={{borderColor:HAIR}}>
          <div style={{background:BURGUNDY}} className="text-white px-3 py-2.5 text-[11px] font-semibold flex"><span className="flex-1">Ledger</span><span className="w-16 text-right">Dr</span><span className="w-16 text-right">Cr</span></div>
          {rows.map(r=>(<div key={r.name} className="flex px-3 py-2 text-[12.5px] border-b" style={{borderColor:"var(--kk-hair)"}}><span className="flex-1 truncate">{r.name}</span><span className="w-16 text-right font-mono">{r.b>0?fmt(r.b):""}</span><span className="w-16 text-right font-mono">{r.b<0?fmt(-r.b):""}</span></div>))}
          <div className="flex px-3 py-2 text-[12.5px] font-bold" style={{background:SOFT}}><span className="flex-1">Total</span><span className="w-16 text-right font-mono">{fmt(drTot)}</span><span className="w-16 text-right font-mono">{fmt(crTot)}</span></div>
        </div>
        <p className="text-[11px] text-stone-400 mt-3 text-center">{Math.round(drTot)===Math.round(crTot)?"✓ Dr = Cr":"Out of balance"}</p>
      </div>
    </div>
  );
}

/* ===== Receipts & Payments (for "I use other software" mode) ===== */
function ReceiptsPayments({ ledgers, vouchers, onBack }) {
  const cashBank = new Set(ledgers.filter(l=>["Cash-in-Hand","Bank Accounts","Bank OD A/c"].includes(l.group)).map(l=>l.name));
  const opening = ledgers.filter(l=>cashBank.has(l.name)).reduce((s,l)=>s+(l.opening||0),0);
  const receipts={}, payments={};
  vouchers.forEach(v=>{ const cb=v.entries.find(e=>cashBank.has(e.ledger)); const other=v.entries.find(e=>!cashBank.has(e.ledger)); if(!cb||!other)return;
    if(cb.side==="dr"){ receipts[other.ledger]=(receipts[other.ledger]||0)+cb.amount; } else { payments[other.ledger]=(payments[other.ledger]||0)+cb.amount; } });
  const rTot=Object.values(receipts).reduce((s,x)=>s+x,0), pTot=Object.values(payments).reduce((s,x)=>s+x,0);
  const closing = opening + rTot - pTot;
  return (
    <div className="flex flex-col min-h-[600px]"><BackHeader title="Receipts & Payments" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        <div className="bg-white border rounded-2xl overflow-hidden mb-3" style={{borderColor:HAIR}}>
          <StmtHead left="Receipts" />
          <StmtRow label="Opening balance (cash + bank)" value={fmt(opening)} sub/>
          {Object.entries(receipts).map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)}/>)}
          <StmtRow label="Total receipts" value={fmt(opening+rTot)} tot/>
        </div>
        <div className="bg-white border rounded-2xl overflow-hidden" style={{borderColor:HAIR}}>
          <StmtHead left="Payments" />
          {Object.entries(payments).map(([n,x])=><StmtRow key={n} label={n} value={fmt(x)}/>)}
          <StmtRow label="Closing balance (cash + bank)" value={fmt(closing)} sub/>
          <StmtRow label="Total payments" value={fmt(pTot+closing)} tot/>
        </div>
        <p className="text-[11px] text-stone-400 mt-3 text-center">Pure cash/bank movement — ideal when your main books live elsewhere.</p>
      </div>
    </div>
  );
}

/* ===== Export to Tally ===== */
function ExportTally({ ledgers, vouchers, importTallyMasters, onBack }) {
  const importRef = useRef(null);
  const [scope,setScope]=useState("both"); const [from,setFrom]=useState(FY_START); const [to,setTo]=useState(todayISO());
  const [sheet,setSheet]=useState(false); const [toast,setToast]=useState("");
  const inRange = vouchers.filter(v=>v.date>=from&&v.date<=to);
  const xml = useMemo(()=>buildTallyXML({ledgers,vouchers,scope,from,to}),[ledgers,vouchers,scope,from,to]);
  const filename = `Kaarkun_Tally_${from}_to_${to}.xml`;
  const flash=(m)=>{setToast(m);setTimeout(()=>setToast(""),2600);};
  const blobFile=()=>{ const blob=new Blob([xml],{type:"application/xml"}); return {blob,file:new File([blob],filename,{type:"application/xml"})}; };
  function download(){ const {blob}=blobFile(); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); flash("XML downloaded"); }
  async function systemShare(){ const {file}=blobFile(); try{ if(navigator.canShare&&navigator.canShare({files:[file]})){ await navigator.share({files:[file],title:"Kaarkun Tally Export",text:"Tally XML from Kaarkun"}); return; } if(navigator.share){ await navigator.share({title:"Kaarkun Tally Export",text:"Tally XML from Kaarkun"});} else throw 0; }catch(e){ download(); flash("Share unavailable — downloaded instead"); } }
  function whatsapp(){ download(); window.open(`https://wa.me/?text=${encodeURIComponent(`Kaarkun — Tally XML (${from} to ${to}). File downloaded — please attach "${filename}".`)}`,"_blank"); }
  function email(){ download(); window.open(`https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent("Kaarkun — Tally XML export")}&body=${encodeURIComponent(`Tally XML for ${from} to ${to}. File downloaded as "${filename}" — attach before sending.`)}`,"_blank"); }
  async function copy(){ try{ await navigator.clipboard.writeText(xml); flash("XML copied"); }catch(e){ flash("Copy failed"); } }
  function downloadCSV(){
    const rows = [["Date","Type","Voucher No","Dr Ledger","Cr Ledger","Amount","Party","Narration"]];
    let n=0; [...inRange].sort((a,b)=>a.date.localeCompare(b.date)).forEach(v=>{ n+=1;
      const dr=v.entries.filter(e=>e.side==="dr").map(e=>e.ledger).join(" + ");
      const cr=v.entries.filter(e=>e.side==="cr").map(e=>e.ledger).join(" + ");
      rows.push([v.date,v.type,"KK-"+String(n).padStart(4,"0"),dr,cr,v.entries[0]?.amount||0,v.party||"",(v.narration||"").replace(/"/g,"'")]);
    });
    const csv = rows.map(r=>r.map(c=>`"${c}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF"+csv],{type:"text/csv"}); const url=URL.createObjectURL(blob);
    const a=document.createElement("a"); a.href=url; a.download=`Kaarkun_DayBook_${from}_to_${to}.csv`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    flash("CSV downloaded — opens in Excel");
  }
  async function onImportFile(e){
    const f=e.target.files&&e.target.files[0]; e.target.value=""; if(!f)return;
    try{ const text=await f.text(); const r=importTallyMasters(text); flash(`Imported ${r.added} of ${r.total} ledgers from Tally`); }
    catch(err){ flash("Couldn't read that XML — export Masters from Tally and retry"); }
  }
  const ShareBtn = ({icon,label,onClick,bg}) => (<button onClick={()=>{setSheet(false);onClick();}} className="flex flex-col items-center gap-2 py-2"><span style={{background:bg}} className="w-14 h-14 rounded-2xl grid place-items-center">{icon}</span><span className="text-[11px] font-medium text-stone-600">{label}</span></button>);
  return (
    <div className="flex flex-col min-h-[600px] relative"><BackHeader title="Export to Tally" onBack={onBack} />
      <div className="px-4 flex-1 overflow-y-auto">
        <p className="text-stone-500 text-xs mb-3">Tally Prime–compatible XML.</p>
        <div className="flex rounded-xl p-1 mb-3" style={{background:"var(--kk-tint2)"}}>{[["both","Both"],["masters","Masters"],["vouchers","Vouchers"]].map(([id,lb])=>(<button key={id} onClick={()=>setScope(id)} style={scope===id?{background:"#fff",color:BURGUNDY,boxShadow:"0 1px 4px rgba(0,0,0,.08)"}:{color:"var(--kk-muted2)"}} className="flex-1 py-2 rounded-lg text-xs font-semibold">{lb}</button>))}</div>
        <label className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 block mb-1.5">Period — any range</label>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 bg-white border rounded-xl px-3 py-2.5 flex items-center gap-2" style={{borderColor:HAIR}}><Calendar size={15} className="text-stone-400"/><input type="date" value={from} max={to} onChange={e=>setFrom(e.target.value)} className="flex-1 outline-none text-[13px] bg-transparent"/></div>
          <span className="text-stone-400 text-xs">to</span>
          <div className="flex-1 bg-white border rounded-xl px-3 py-2.5 flex items-center gap-2" style={{borderColor:HAIR}}><Calendar size={15} className="text-stone-400"/><input type="date" value={to} min={from} onChange={e=>setTo(e.target.value)} className="flex-1 outline-none text-[13px] bg-transparent"/></div>
        </div>
        <div className="flex gap-2 mb-3 flex-wrap">{[["This month",()=>{const d=new Date();setFrom(`${d.getFullYear()}-${pad(d.getMonth()+1)}-01`);setTo(todayISO());}],["This FY",()=>{setFrom(FY_START);setTo(todayISO());}],["All",()=>{setFrom("2000-01-01");setTo(todayISO());}]].map(([lb,fn])=>(<button key={lb} onClick={fn} className="text-[11px] font-semibold text-stone-600 rounded-lg px-3 py-1.5" style={{background:"var(--kk-tint2)"}}>{lb}</button>))}</div>
        <div className="rounded-xl px-3 py-2.5 text-[12px] font-medium mb-3" style={{background:TINT,color:BURGUNDY}}>In range: {inRange.length} voucher{inRange.length!==1?"s":""} · {ledgers.length} ledgers</div>
        <div className="rounded-xl p-3 font-mono text-[9.5px] leading-relaxed overflow-x-auto mb-3" style={{background:"#241318"}}><pre style={{color:"#E7B9C6"}} className="whitespace-pre-wrap">{xml.slice(0,340)}…</pre></div>
      </div>
      <div className="p-4 space-y-2">
        <button onClick={()=>setSheet(true)} style={{background:GOLD,color:"#3a2a08"}} className="w-full rounded-xl py-3.5 font-bold text-sm flex items-center justify-center gap-2 active:scale-[.99] transition"><Download size={18}/>Export Tally XML</button>
        <div className="flex gap-2">
          <button onClick={downloadCSV} className="flex-1 bg-white border rounded-xl py-3 font-semibold text-xs" style={{borderColor:HAIR,color:"var(--kk-muted)"}}>⬇ Day Book CSV (Excel)</button>
          <button onClick={()=>importRef.current&&importRef.current.click()} className="flex-1 bg-white border rounded-xl py-3 font-semibold text-xs" style={{borderColor:HAIR,color:"var(--kk-muted)"}}>⬆ Import Tally masters</button>
          <input ref={importRef} type="file" accept=".xml,text/xml" onChange={onImportFile} className="hidden" />
        </div>
      </div>
      {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-24 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-30">{toast}</div>}
      {sheet && (<>
        <div onClick={()=>setSheet(false)} style={{background:"rgba(36,19,24,.4)"}} className="absolute inset-0 z-20"/>
        <div className="absolute left-0 right-0 bottom-0 bg-white rounded-t-3xl p-4 pb-7 z-30" style={{boxShadow:"0 -20px 40px -20px rgba(0,0,0,.4)"}}>
          <div className="w-9 h-1 rounded-full mx-auto mb-3" style={{background:HAIR}}/>
          <h3 className="text-[16px] font-bold">Share Tally XML</h3><p className="text-stone-500 text-[11px] mb-3">{filename}</p>
          <div className="grid grid-cols-4 gap-1">
            <ShareBtn label="WhatsApp" onClick={whatsapp} bg="#E7F7EC" icon={<MessageCircle size={24} color="#25D366"/>} />
            <ShareBtn label="Email" onClick={email} bg="var(--kk-chip-dr)" icon={<Mail size={24} color={EXP}/>} />
            <ShareBtn label="Share…" onClick={systemShare} bg="var(--kk-info-bg)" icon={<Share2 size={24} color="#3F6E8C"/>} />
            <ShareBtn label="Copy XML" onClick={copy} bg="#F3EEF7" icon={<Copy size={24} color="#7B5EA7"/>} />
          </div>
          <button onClick={()=>{setSheet(false);download();}} style={{background:BURGUNDY}} className="w-full text-white rounded-xl py-3.5 font-semibold text-sm mt-3 flex items-center justify-center gap-2"><Download size={18}/>Download to device</button>
          <p className="text-[10.5px] text-stone-400 text-center mt-3 leading-relaxed">“Share…” opens your phone's full share sheet (Gmail, WhatsApp, Drive…). For WhatsApp/Email the file is downloaded so you can attach it.</p>
        </div>
      </>)}
    </div>
  );
}

/* ===== Settings ===== */
function SettingsSheet({ settings, setSettings, sprout = { admin: false, email: "" }, onClose, onReset, companies = [], activeCo, onSwitchCo, onAddCo, onBackup, onRestore }) {
  const [wakeNote, setWakeNote] = useState(false);
  const [newCo, setNewCo] = useState("");
  const [pinDraft, setPinDraft] = useState("");
  const restoreRef = useRef(null);
  const [note, setNote] = useState("");
  const flash = (m)=>{ setNote(m); setTimeout(()=>setNote(""), 2500); };
  const set = (k,v)=>setSettings(s=>({...s,[k]:v}));
  const [showOwner, setShowOwner] = useState(false);
  const taps = useRef(0);
  const versionTap = () => { taps.current += 1; if (taps.current >= 7) { taps.current = 0; setShowOwner(true); } };
  async function onRestoreFile(e){
    const f=e.target.files&&e.target.files[0]; e.target.value=""; if(!f)return;
    try{ const obj=JSON.parse(await f.text()); onRestore(obj); flash("Backup restored"); }
    catch(err){ flash("Invalid backup file"); }
  }
  const Seg = ({ k, options }) => (
    <div className="flex rounded-xl p-1 mt-1.5" style={{background:"var(--kk-tint2)"}}>{options.map(([id,lb])=>(<button key={id} onClick={()=>set(k,id)} style={settings[k]===id?{background:"#fff",color:BURGUNDY,boxShadow:"0 1px 4px rgba(0,0,0,.08)"}:{color:"var(--kk-muted2)"}} className="flex-1 py-2 rounded-lg text-[12px] font-semibold">{lb}</button>))}</div>
  );
  return (
    <div className="absolute inset-0 z-40 flex flex-col" style={{background:PAPER}}>
      <Header title="Settings" right={<button onClick={onClose} className="text-stone-400"><X size={20}/></button>} />
      <div className="px-4 flex-1 overflow-y-auto pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mb-1">Company / books</p>
        <div className="bg-white border rounded-xl p-3 mb-1" style={{borderColor:HAIR}}>
          {companies.map(c=>(
            <button key={c.id} onClick={()=>onSwitchCo(c.id)} className="w-full flex items-center justify-between py-2 border-b last:border-b-0" style={{borderColor:"var(--kk-hair)"}}>
              <span className="text-[13px] font-semibold">{c.name}</span>
              <span className="w-4.5 h-4.5 w-[18px] h-[18px] rounded-full border-2" style={c.id===activeCo?{borderColor:BURGUNDY,background:BURGUNDY,boxShadow:"inset 0 0 0 3px #fff"}:{borderColor:HAIR}}/>
            </button>
          ))}
          <div className="flex gap-2 mt-2.5">
            <input value={newCo} onChange={e=>setNewCo(e.target.value)} placeholder="New company name" className="flex-1 outline-none text-sm border rounded-lg px-3 py-2" style={{borderColor:HAIR}}/>
            <button onClick={()=>{ if(newCo.trim()){ onAddCo(newCo.trim()); setNewCo(""); } }} style={{background:TINT,color:BURGUNDY}} className="rounded-lg px-3 font-semibold text-xs">+ Add</button>
          </div>
        </div>
        <p className="text-[10.5px] text-stone-400 mb-4 px-1">Each company keeps its own ledgers, vouchers & audit log.</p>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mb-1">Appearance · theme templates</p>
        <div className="grid grid-cols-2 gap-2 mb-1">
          {Object.entries(THEMES).map(([id, t]) => (
            <button key={id} onClick={() => set("theme", id)} className="rounded-xl p-2.5 text-left border-[1.5px] transition"
              style={{ borderColor: settings.theme === id ? t.primary : "var(--kk-hair)", background: t.card, boxShadow: settings.theme === id ? `0 0 0 2px ${t.primary}33` : "none" }}>
              <div className="flex gap-1.5 mb-1.5 items-center">
                {[t.primary, t.accent, t.paper].map((c, i) => (
                  <span key={i} className="w-4 h-4 rounded-full" style={{ background: c, border: "1px solid rgba(0,0,0,.12)" }} />
                ))}
                {settings.theme === id && <Check size={13} style={{ color: t.primary, marginLeft: "auto" }} />}
              </div>
              <b className="text-[12px]" style={{ color: t.ink }}>{t.name}</b>
            </button>
          ))}
        </div>
        <p className="text-[10.5px] text-stone-400 mb-4 px-1">Recolors the whole app instantly — logo, buttons, reports & alerts included.</p>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mb-1">Type of account</p>
        <Seg k="accountType" options={[["business","Business"],["profession","Profession"],["ngo","NGO"],["personal","Personal"]]} />
        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">How you use it</p>
        <button onClick={()=>set("mode","complete")} className="w-full text-left border rounded-xl p-3 mt-1.5 bg-white flex items-start gap-2.5" style={settings.mode==="complete"?{borderColor:BURGUNDY}:{borderColor:HAIR}}>
          <Layers size={16} color={BURGUNDY} className="mt-0.5"/><div><b className="text-[13px]">Complete accounts here</b><div className="text-[11px] text-stone-500">Full double-entry · P&L, Balance Sheet, Trial Balance.</div></div>
        </button>
        <button onClick={()=>set("mode","rnp")} className="w-full text-left border rounded-xl p-3 mt-2 bg-white flex items-start gap-2.5" style={settings.mode==="rnp"?{borderColor:BURGUNDY}:{borderColor:HAIR}}>
          <ArrowLeftRight size={16} color={BURGUNDY} className="mt-0.5"/><div><b className="text-[13px]">Only receipts & payments</b><div className="text-[11px] text-stone-500">I use other software · just record cash/bank in & out, then export.</div></div>
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">Tax profile</p>
        <div className="bg-white border rounded-xl p-3" style={{borderColor:HAIR}}>
          <div className="flex items-center justify-between">
            <div><b className="text-[13px]">GST registered</b><div className="text-[11px] text-stone-500">Enables RCM, ITC & e-way alerts</div></div>
            <button onClick={()=>set("gstRegistered",!settings.gstRegistered)} className="w-11 h-6 rounded-full relative transition" style={{background:settings.gstRegistered?BURGUNDY:"var(--kk-toggle-off)"}}>
              <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all" style={{left:settings.gstRegistered?"22px":"2px"}}/></button>
          </div>
          {settings.gstRegistered && (
            <div className="flex items-center justify-between mt-3 pt-3 border-t" style={{borderColor:HAIR}}>
              <div><b className="text-[13px]">Composition scheme</b><div className="text-[11px] text-stone-500">Bill of Supply alerts on sales</div></div>
              <button onClick={()=>set("composition",!settings.composition)} className="w-11 h-6 rounded-full relative transition" style={{background:settings.composition?BURGUNDY:"var(--kk-toggle-off)"}}>
                <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all" style={{left:settings.composition?"22px":"2px"}}/></button>
            </div>
          )}
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">Security</p>
        <div className="bg-white border rounded-xl p-3" style={{borderColor:HAIR}}>
          {settings.pin ? (
            <div className="flex items-center justify-between">
              <div><b className="text-[13px]">App lock is ON</b><div className="text-[11px] text-stone-500">PIN asked when Kaarkun opens</div></div>
              <button onClick={()=>{ set("pin", null); flash("PIN removed"); }} className="text-xs font-semibold px-3 py-2 rounded-lg" style={{background:"var(--kk-chip-dr)",color:EXP}}>Remove PIN</button>
            </div>
          ) : (
            <div>
              <b className="text-[13px]">Set an app PIN</b>
              <div className="flex gap-2 mt-2">
                <input type="password" inputMode="numeric" value={pinDraft} onChange={e=>setPinDraft(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="4–6 digits" className="flex-1 outline-none text-sm border rounded-lg px-3 py-2.5 font-mono" style={{borderColor:HAIR}}/>
                <button onClick={()=>{ if(pinDraft.length>=4){ set("pin", pinDraft); setPinDraft(""); flash("PIN set — locks on next open"); } }} style={{background:BURGUNDY}} className="text-white rounded-lg px-4 font-semibold text-xs">Set</button>
              </div>
            </div>
          )}
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">Backup</p>
        <div className="bg-white border rounded-xl p-3 flex gap-2" style={{borderColor:HAIR}}>
          <button onClick={()=>{ onBackup(); flash("Backup downloaded"); }} className="flex-1 rounded-lg py-2.5 font-semibold text-xs" style={{background:TINT,color:BURGUNDY}}>⬇ Download backup</button>
          <button onClick={()=>restoreRef.current&&restoreRef.current.click()} className="flex-1 rounded-lg py-2.5 font-semibold text-xs border" style={{borderColor:HAIR,color:"var(--kk-muted)"}}>⬆ Restore from file</button>
          <input ref={restoreRef} type="file" accept="application/json" onChange={onRestoreFile} className="hidden"/>
        </div>
        <p className="text-[10.5px] text-stone-400 mt-1 mb-4 px-1">Keep a backup safe — data currently lives only on this device.</p>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-1 mb-1">Voice</p>
        <div className="bg-white border rounded-xl p-3" style={{borderColor:HAIR}}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5"><Lock size={17} color={BURGUNDY}/><div><b className="text-[13px]">Wake &amp; record on lock screen</b><div className="text-[11px] text-stone-500">Say “Hey Kaarkun” to record even when locked.</div></div></div>
            <button onClick={()=>{ set("wakeOnLock",!settings.wakeOnLock); setWakeNote(true); }} className="w-11 h-6 rounded-full relative transition" style={{background:settings.wakeOnLock?BURGUNDY:"var(--kk-toggle-off)"}}>
              <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all" style={{left:settings.wakeOnLock?"22px":"2px"}}/>
            </button>
          </div>
          {wakeNote && (<div className="mt-2.5 rounded-lg p-2.5 text-[11px] leading-relaxed" style={{background:"var(--kk-warn-bg)",color:"var(--kk-warn-fg)"}}>⚠️ Always-listening on a locked phone needs the installed Kaarkun app and microphone permission. In this in-browser preview it can't run in the background — it's ready for the native build.</div>)}
        </div>
        <div className="bg-white border rounded-xl p-3 mt-2" style={{borderColor:HAIR}}>
          <div className="flex items-center justify-between">
            <div><b className="text-[13px]">Read entry back aloud</b><div className="text-[11px] text-stone-500">Speaks the voucher before you confirm</div></div>
            <button onClick={()=>set("readBack", settings.readBack===false?true:false)} className="w-11 h-6 rounded-full relative transition" style={{background:settings.readBack!==false?BURGUNDY:"var(--kk-toggle-off)"}}>
              <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all" style={{left:settings.readBack!==false?"22px":"2px"}}/></button>
          </div>
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-3 mb-1">Language</p>
        <Seg k="lang" options={[["en-IN","English"],["hi-IN","हिन्दी"],["kn-IN","ಕನ್ನಡ"]]} />

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">AI key</p>
        <div className="bg-white border rounded-xl p-3" style={{borderColor:HAIR}}>
          <b className="text-[13px] flex items-center gap-2"><Camera size={15} color={BURGUNDY}/>Anthropic API key</b>
          <div className="text-[11px] text-stone-500 mt-0.5 mb-2">Needed for Photo scan when the app runs outside Claude (the phone app or GitHub Pages). Stored only on this device.</div>
          <input type="password" value={settings.scanKey||""} onChange={e=>set("scanKey",e.target.value.trim())} placeholder="sk-ant-…" className="w-full outline-none text-sm border rounded-lg px-3 py-2.5 font-mono" style={{borderColor:HAIR}} />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-2">Brand</p>
        <div className="grid grid-cols-2 gap-2"><BrandSwatch variant="light"/><BrandSwatch variant="dark"/></div>

        <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-400 mt-5 mb-1">About</p>
        <div className="bg-white border rounded-xl p-3" style={{borderColor:HAIR}}>
          <b className="text-[13px]">Kaarkun</b>
          <div className="text-[11px] text-stone-500 mt-0.5">Published by {PUBLISHER.name}, {PUBLISHER.place}.</div>
          <div onClick={versionTap} data-version className="text-[11px] text-stone-400 mt-0.5 select-none">Version {APP_VERSION}{sprout.admin ? " · owner mode" : ""}</div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[12px] font-semibold">
            <a href={PUBLISHER.privacy} target="_blank" rel="noopener noreferrer" className="underline" style={{color:BURGUNDY}}>Privacy policy</a>
            <a href={"mailto:" + PUBLISHER.email} className="underline" style={{color:BURGUNDY}}>{PUBLISHER.email}</a>
          </div>
        </div>

        <button onClick={()=>{onReset();onClose();}} className="w-full text-stone-400 text-xs flex items-center justify-center gap-1.5 py-4 mt-3"><RotateCcw size={13}/>Reset to sample data</button>
        {note && <div className="fixed left-1/2 -translate-x-1/2 bottom-8 bg-stone-900 text-white text-xs px-4 py-2.5 rounded-full z-50">{note}</div>}
        {showOwner && <OwnerSheet sprout={sprout} setSettings={setSettings} onClose={() => setShowOwner(false)} />}
      </div>
    </div>
  );
}
