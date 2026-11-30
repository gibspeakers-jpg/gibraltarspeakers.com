import { describe, it, expect } from "vitest";
import {
  club,
  meeting,
  costs,
  membershipFees,
  links,
  benefits,
  meetingFormat,
  faqs,
  nav,
  seo,
  siteUrl,
  openHouse,
  isOpenHouseVisible,
  showOpenHouse,
} from "./site";

const httpUrl = /^https?:\/\/\S+$/;
const mailtoUrl = /^mailto:\S+$/;

describe("club", () => {
  it("has required identity fields", () => {
    expect(club.name).toMatch(/Gibraltar/);
    expect(club.clubNumber).toBe("7961326");
    expect(club.city).toBe("Gibraltar");
  });
});

describe("siteUrl", () => {
  it("points at the public www domain", () => {
    expect(siteUrl).toBe("https://www.gibraltarspeakers.com");
  });
});

describe("openHouse", () => {
  it("has 16 Nov 2026 GFSB details", () => {
    expect(openHouse.dateLabel).toMatch(/16 November 2026/);
    expect(openHouse.addressLine).toMatch(/Irish Town/);
    expect(openHouse.timeLabel).toMatch(/6:30/);
    expect(openHouse.visibleUntil).toBe("2026-11-16");
  });

  it("is visible through 16 Nov 2026 Europe/Gibraltar and hidden from 17 Nov", () => {
    expect(isOpenHouseVisible(new Date("2026-11-16T12:00:00+01:00"))).toBe(true);
    expect(isOpenHouseVisible(new Date("2026-11-16T23:30:00+01:00"))).toBe(true);
    expect(isOpenHouseVisible(new Date("2026-11-17T00:00:00+01:00"))).toBe(false);
    expect(isOpenHouseVisible(new Date("2026-11-17T12:00:00+01:00"))).toBe(false);
  });
});

describe("meeting", () => {
  it("is every Monday at 19:00 at Kings Bastion without a room number", () => {
    expect(meeting.cadence).toBe("Every Monday");
    expect(meeting.day).toBe("Monday");
    expect(meeting.startTime).toBe("19:00");
    expect(meeting.venueName).toMatch(/Kings Bastion/);
    expect("room" in meeting).toBe(false);
    expect(meeting.latestInfoNote).toMatch(/WhatsApp community/i);
  });

  it("lasts about an hour", () => {
    expect(meeting.durationMinutes).toBe(60);
    expect(meeting.durationLabel).toMatch(/about an hour/i);
  });

  it("documents Dec/Jan holiday break", () => {
    expect(meeting.holidayBreak).toMatch(/14 December/);
    expect(meeting.holidayBreak).toMatch(/11 January/);
  });

  it("has geo coordinates for Gibraltar", () => {
    expect(meeting.geo.latitude).toBeGreaterThan(36);
    expect(meeting.geo.latitude).toBeLessThan(37);
    expect(meeting.geo.longitude).toBeGreaterThan(-6);
    expect(meeting.geo.longitude).toBeLessThan(-5);
  });
});

describe("costs", () => {
  it("uses locked GBP framing", () => {
    expect(costs.headline).toBe("£14 a month");
    expect(costs.firstSixMonthsAmount).toBe("£80");
    expect(costs.firstSixMonthsNote).toMatch(/£80/);
    expect(costs.firstSixMonthsNote).toMatch(/membership only|joining fee and room fee/i);
    expect(costs.ongoingNote).toMatch(/£14/);
    expect(costs.scheduleHref).toBe("/membership");
  });
});

describe("membershipFees", () => {
  it("lists Dec-26 through Sep-27 without Oct or Nov rows", () => {
    expect(membershipFees.rows.map((r) => r.month)).toEqual([
      "Dec-26",
      "Jan-27",
      "Feb-27",
      "Mar-27",
      "Apr-27",
      "May-27",
      "Jun-27",
      "Jul-27",
      "Aug-27",
      "Sep-27",
    ]);
    for (const row of membershipFees.rows) {
      expect(row.month).not.toMatch(/^Oct-|^Nov-/);
    }
  });

  it("matches spreadsheet totals for each joining month", () => {
    expect(membershipFees.rows[0]).toMatchObject({
      month: "Dec-26",
      memberFee: "£100",
      joiningFee: "£20",
      roomFee: "£40",
      total: "£160",
    });
    expect(membershipFees.rows[4]).toMatchObject({
      month: "Apr-27",
      memberFee: "£60",
      total: "£104",
    });
    expect(membershipFees.rows[5]).toMatchObject({
      month: "May-27",
      memberFee: "£110",
      total: "£174",
    });
  });

  it("documents the non-member session fee", () => {
    expect(membershipFees.guestFee.amount).toBe("£2");
    expect(membershipFees.guestFee.note).toMatch(/£2 per person per session/);
  });

  it("uses hyphen-minus in explanatory copy", () => {
    const blob = `${membershipFees.intro} ${membershipFees.totalsNote} ${membershipFees.guestFee.note}`;
    expect(blob).not.toMatch(/[\u2013\u2014]/);
    expect(blob).not.toMatch(/&mdash;|&ndash;/);
  });
});

describe("links", () => {
  it("uses info@ email and WhatsApp community invite", () => {
    expect(links.email.href).toMatch(mailtoUrl);
    expect(links.email.display).toBe("info@gibraltarspeakers.com");
    expect(links.whatsappCommunity.href).toContain("chat.whatsapp.com");
    expect(links.whatsappCommunity.label).toMatch(/WhatsApp community/i);
  });

  it("includes Facebook and LinkedIn only among socials", () => {
    expect(links.facebook.href).toContain("facebook.com/GibraltarToastmasters");
    expect(links.linkedin.href).toContain("linkedin.com/company/gibraltar-speakers");
    expect(links.github.href).toContain("gibspeakers-jpg/gibraltarspeakers.com");
    expect("instagram" in links).toBe(false);
    expect("toastmastersDirectory" in links).toBe(false);
  });

  it("all http(s) href values are valid", () => {
    for (const [key, link] of Object.entries(links)) {
      if (key === "email") {
        expect(link.href).toMatch(mailtoUrl);
      } else {
        expect(link.href, `links.${key}.href`).toMatch(httpUrl);
      }
      expect(link.label).toBeTruthy();
    }
  });
});

describe("content collections", () => {
  it("benefits / format / faqs are complete", () => {
    expect(benefits.length).toBeGreaterThan(0);
    expect(meetingFormat.length).toBeGreaterThan(0);
    expect(faqs.length).toBeGreaterThan(0);
    expect(faqs.some((f) => f.a.includes("£80"))).toBe(true);
    expect(faqs.some((f) => f.a.includes("£14"))).toBe(true);
    expect(faqs.some((f) => f.a.includes("£2 per person per session"))).toBe(true);
    expect(faqs.some((f) => f.a.includes("14 December"))).toBe(true);
    expect(faqs.some((f) => /Room\s*\d/i.test(f.a))).toBe(false);
  });

  it("site-facing strings use hyphen-minus, not em dashes", () => {
    const blobs = [
      ...faqs.map((f) => `${f.q} ${f.a}`),
      ...benefits.map((b) => `${b.title} ${b.body}`),
      ...meetingFormat.map((m) => `${m.title} ${m.body}`),
      seo.title,
      seo.description,
      club.statusNote,
      meeting.latestInfoNote,
      openHouse.blurb,
      openHouse.timeLabel,
    ].join("\n");
    expect(blobs).not.toMatch(/[\u2013\u2014]/);
    expect(blobs).not.toMatch(/&mdash;|&ndash;/);
  });
});

describe("nav", () => {
  it("uses anchors and includes Open House only while active", () => {
    expect(nav.some((n) => n.href === "#open-house")).toBe(showOpenHouse);
    for (const n of nav) {
      expect(n.href.startsWith("#")).toBe(true);
    }
  });
});

describe("seo", () => {
  it("has required SEO fields", () => {
    expect(seo.title).toMatch(/Gibraltar/);
    expect(seo.description).toMatch(/Monday/);
    expect(seo.locale).toBe("en_GB");
    if (showOpenHouse) {
      expect(seo.description).toMatch(/Open House/);
    } else {
      expect(seo.description).not.toMatch(/Open House/);
    }
  });
});
