// Single source of truth for the Gibraltar Speakers site.
// Change values here; every component reads from this module.
// Do NOT hardcode URLs, phone numbers, fees, or meeting details anywhere else.

export const siteUrl = "https://www.gibraltarspeakers.com" as const;

export const club = {
  name: "Gibraltar Speakers Toastmasters Club",
  shortName: "Gibraltar Speakers",
  officialName: "Gibraltar Speakers",
  clubNumber: "7961326",
  chartered: "2022-08-01",
  city: "Gibraltar",
  country: "Gibraltar",
  district: "107",
  area: "1",
  division: "E",
  tagline: "Where Leaders Are Made",
  /** Default visit note when the club is meeting as usual. */
  statusNote:
    "Email us to visit any Monday evening - or join our WhatsApp community for the latest meeting info.",
} as const;

export const openHouse = {
  theme: "Find Your Voice",
  dateLabel: "Monday 16 November 2026",
  /** Inclusive last calendar day marketing is shown (Europe/Gibraltar). Hidden from 17 Nov 2026. */
  visibleUntil: "2026-11-16",
  startTime: "18:30",
  endTime: "20:00",
  timeLabel: "6:30-8:00 PM",
  venueName: "Gibraltar Federation of Small Businesses (GFSB)",
  addressLine: "122 Irish Town, Gibraltar",
  blurb:
    "See a Toastmasters meeting in action - prepared speeches, Table Topics, and a warm welcome. Free to attend; no pressure to speak.",
} as const;

/** YYYY-MM-DD in Europe/Gibraltar for the given instant. */
export function gibraltarCalendarDate(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Gibraltar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Open House section/CTAs stay visible through end of visibleUntil (Gibraltar calendar). */
export function isOpenHouseVisible(now = new Date()): boolean {
  return gibraltarCalendarDate(now) <= openHouse.visibleUntil;
}

export const showOpenHouse = isOpenHouseVisible();

/**
 * Winter holiday closure. Banner is visible through end of bannerVisibleUntil
 * (Europe/Gibraltar calendar) and hides from resumeDate - meetings resume that Monday.
 */
export const holidayBreak = {
  lastMeetingLabel: "Monday 14 December 2026",
  resumeLabel: "Monday 11 January 2027",
  /** First Gibraltar calendar day meetings resume (banner hidden from this date). */
  resumeDate: "2027-01-11",
  /** Inclusive last calendar day the top banner is shown (Europe/Gibraltar). */
  bannerVisibleUntil: "2027-01-10",
  bannerText:
    "Club closed - no meetings until Monday 11 January 2027. Meetings resume that evening at the usual time.",
  summary: "Last meeting of the year: Monday 14 December 2026. We return Monday 11 January 2027.",
} as const;

/** Top closure banner stays visible through end of bannerVisibleUntil (Gibraltar calendar). */
export function isHolidayBannerVisible(now = new Date()): boolean {
  return gibraltarCalendarDate(now) <= holidayBreak.bannerVisibleUntil;
}

export const showHolidayBanner = isHolidayBannerVisible();

export const meeting = {
  cadence: "Every Monday",
  day: "Monday",
  startTime: "19:00",
  startTimeLabel: "7:00 PM",
  arriveBy: "18:45",
  arriveByLabel: "6:45 PM",
  durationMinutes: 60,
  durationLabel: "About an hour",
  venueName: "Kings Bastion Leisure Centre",
  venueSubtitle: "Line Wall Road, Gibraltar",
  addressLine: "Line Wall Road, Gibraltar GX11 1AA",
  latestInfoNote: "Join our WhatsApp community for the latest meeting info.",
  geo: { latitude: 36.1408, longitude: -5.3536 },
  holidayBreak: holidayBreak.summary,
  mapEmbedSrc:
    "https://maps.google.com/maps?q=Kings%20Bastion%20Leisure%20Centre%2C%20Line%20Wall%20Road%2C%20Gibraltar&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Kings+Bastion+Leisure+Centre+Line+Wall+Road+Gibraltar",
} as const;

export const costs = {
  headline: "£14 a month",
  firstSixMonthsAmount: "£80",
  firstSixMonthsPeriod: "membership, first 6 months",
  firstSixMonthsNote:
    "£80 covers membership only for your first 6 months - joining fee and room fee are separate.",
  ongoingNote: "After that, membership works out to £14 a month.",
  nonprofitNote:
    "Toastmasters is a registered non-profit. Every fee goes back into the programme, learning materials, and running the club - nobody profits.",
  scheduleHref: "/membership",
  scheduleLabel: "Monthly joining costs",
} as const;

/** Joining-month fee schedule (Dec-26 through Sep-27). Oct/Nov rows omitted. */
export const membershipFees = {
  title: "Membership costs",
  eyebrow: "Fees",
  intro:
    "Membership is paid in six-month periods. The table below shows the total to join in each month - member fee, joining fee, and room fee combined.",
  totalsNote:
    "Each total is for joining that month: member fee + joining fee + room fee. Fees cover materials and the cost of running the club.",
  guestFee: {
    amount: "£2",
    per: "per person per session",
    note: "Non-members pay £2 per person per session.",
  },
  rows: [
    { month: "Dec-26", memberFee: "£100", joiningFee: "£20", roomFee: "£40", total: "£160" },
    { month: "Jan-27", memberFee: "£90", joiningFee: "£20", roomFee: "£36", total: "£146" },
    { month: "Feb-27", memberFee: "£80", joiningFee: "£20", roomFee: "£32", total: "£132" },
    { month: "Mar-27", memberFee: "£70", joiningFee: "£20", roomFee: "£28", total: "£118" },
    { month: "Apr-27", memberFee: "£60", joiningFee: "£20", roomFee: "£24", total: "£104" },
    { month: "May-27", memberFee: "£110", joiningFee: "£20", roomFee: "£44", total: "£174" },
    { month: "Jun-27", memberFee: "£100", joiningFee: "£20", roomFee: "£40", total: "£160" },
    { month: "Jul-27", memberFee: "£90", joiningFee: "£20", roomFee: "£36", total: "£146" },
    { month: "Aug-27", memberFee: "£80", joiningFee: "£20", roomFee: "£32", total: "£132" },
    { month: "Sep-27", memberFee: "£70", joiningFee: "£20", roomFee: "£28", total: "£118" },
  ],
} as const;

export const links = {
  email: {
    label: "Email us",
    href: "mailto:info@gibraltarspeakers.com?subject=I%27d%20like%20to%20visit%20a%20meeting",
    display: "info@gibraltarspeakers.com",
  },
  whatsappCommunity: {
    label: "Join our WhatsApp community",
    href: "https://chat.whatsapp.com/CtmsqjINUmw265kCaplX17",
  },
  facebook: {
    label: "Facebook",
    href: "https://www.facebook.com/GibraltarToastmasters",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/gibraltar-speakers-toastmasters-club",
  },
  github: {
    label: "GitHub repository",
    href: "https://github.com/gibspeakers-jpg/gibraltarspeakers.com",
  },
} as const;

export const benefits = [
  {
    title: "Speak with confidence",
    body: "From your first Table Topic to a prepared speech, every meeting gives you a safe, supportive stage to practise on - in English.",
    icon: "mic",
  },
  {
    title: "Grow as a leader",
    body: "Take on rotating meeting roles - Toastmaster, Evaluator, Timer - and discover how public speaking skills translate straight into leadership.",
    icon: "leader",
  },
  {
    title: "Pathways learning",
    body: "Follow the official Toastmasters Pathways curriculum: self-paced online projects that turn real meetings into real progress.",
    icon: "path",
  },
  {
    title: "A Gibraltar community",
    body: "Meet neighbours and professionals on the Rock who want the same thing you do: clearer communication and stronger confidence.",
    icon: "globe",
  },
  {
    title: "Zero pressure first visit",
    body: "Come as a guest, sit back, and watch. You are never asked to speak on your first visit - learn the ropes, then jump in when you are ready.",
    icon: "hand",
  },
  {
    title: "Real progress, fair cost",
    body: "Weekly practice for £14 a month. Compare that to a single coaching session and the value becomes obvious.",
    icon: "coin",
  },
] as const;

export const meetingFormat = [
  {
    title: "Prepared speeches",
    body: "Two or three members deliver short speeches they have rehearsed as part of their Pathways projects.",
  },
  {
    title: "Table Topics",
    body: "A fun round of short impromptu speeches - one- to two-minute answers to a surprise question. This is where confidence is really built.",
  },
  {
    title: "Evaluations",
    body: "Every speaker gets constructive, encouraging feedback from a trained evaluator. You leave the meeting knowing exactly what to work on next.",
  },
  {
    title: "Meeting roles",
    body: "Timer, Ah-Counter, Grammarian, Toastmaster of the evening - rotating roles that sharpen listening, leadership, and attention to detail.",
  },
] as const;

export const faqs = [
  {
    q: "Will I have to speak on my first visit?",
    a: "No. You are welcome to come, watch, and enjoy the meeting as a guest. We will only invite you to speak when you tell us you are ready.",
  },
  {
    q: "How long is a meeting?",
    a: "About an hour. We start at 7:00 PM, so please try to arrive by 6:45 PM.",
  },
  {
    q: "When and where do you meet?",
    a: showHolidayBanner
      ? "We normally meet every Monday at 7:00 PM at Kings Bastion Leisure Centre, Line Wall Road. We are closed until Monday 11 January 2027 - no meetings at the venue before then. Guests are welcome from then - join our WhatsApp community for the latest meeting info, or email info@gibraltarspeakers.com."
      : "Every Monday at 7:00 PM at Kings Bastion Leisure Centre, Line Wall Road. Guests are welcome - join our WhatsApp community for the latest meeting info, or email info@gibraltarspeakers.com so we know you are coming.",
  },
  {
    q: "What language are meetings in?",
    a: "All meetings are held in English. Every level of English is welcome - Gibraltar is a wonderfully mixed community and so are we.",
  },
  {
    q: "How much does it cost?",
    a: "Membership works out to £14 a month. New members pay £80 membership for the first 6 months - joining fee and room fee are separate. Non-members pay £2 per person per session. Toastmasters is a non-profit - fees cover materials and the cost of running the club.",
  },
  {
    q: "Do I have to commit for a long time?",
    a: "Not at all. Guest visits are free and there is no commitment. Membership is paid in six-month periods, so you can always step away at the next renewal.",
  },
  {
    q: "Do you meet over the holidays?",
    a: "Our last meeting of the year is Monday 14 December 2026. We return Monday 11 January 2027.",
  },
  {
    q: "What is Pathways?",
    a: "Pathways is the official Toastmasters learning programme - a library of self-paced online projects that you work through at real meetings. You choose the path that fits your goals, from persuasive speaking to team leadership.",
  },
  {
    q: "Is there an age limit?",
    a: "Members must be 18 or older. Other than that, we welcome everyone - professionals, retirees, students, career changers.",
  },
] as const;

const navAll = [
  { href: "#open-house", label: "Open House" },
  { href: "#why-join", label: "Why join" },
  { href: "#what-happens", label: "What happens" },
  { href: "#pricing", label: "Pricing" },
  { href: "#meetings", label: "Meetings" },
  { href: "#how-to-join", label: "How to join" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const nav = showOpenHouse
  ? [...navAll]
  : navAll.filter((item) => item.href !== "#open-house");

const seoKeywordsBase = [
  "Toastmasters Gibraltar",
  "public speaking Gibraltar",
  "English speaking club Gibraltar",
  "leadership training Gibraltar",
  "Gibraltar Speakers Toastmasters",
] as const;

function seoDescription(): string {
  if (showHolidayBanner) {
    return "Gibraltar's English-speaking Toastmasters club. Closed until Monday 11 January 2027 - meetings resume then at Kings Bastion. First visit free.";
  }
  if (showOpenHouse) {
    return "Gibraltar's English-speaking Toastmasters club. Every Monday 7 PM at Kings Bastion. Open House 16 November 2026. First visit free.";
  }
  return "Gibraltar's English-speaking Toastmasters club. Every Monday 7 PM at Kings Bastion. First visit free.";
}

export const seo = {
  title: "Gibraltar Speakers Toastmasters - Public Speaking & Leadership Club",
  description: seoDescription(),
  keywords: showOpenHouse
    ? [...seoKeywordsBase, "Open House Toastmasters Gibraltar"]
    : [...seoKeywordsBase],
  ogImage: "/og-image.jpg",
  twitterCard: "summary_large_image",
  locale: "en_GB",
} as const;
