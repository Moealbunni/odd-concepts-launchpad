import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { getGroup, getMediaSections, mediaItems } from "./media";

describe("Work media organization", () => {
  test("the futuristic screen-room video belongs to Shoots in Reels, not Company Promos", () => {
    const item = mediaItems.find((entry) => entry.id === "m-3761");
    if (!item) throw new Error("Missing m-3761");
    assert.equal(item.category, "shoots");
    assert.equal(getGroup(item), "reels");
    const sections = getMediaSections("reels");
    assert.ok(sections.find((section) => section.category === "shoots")?.items.some((entry) => entry.id === item.id));
    assert.equal(sections.find((section) => section.category === "promos")?.items.some((entry) => entry.id === item.id), false);
  });
  test("the five uploaded Gypsy Disco and Vera videos join event artwork reels", () => {
    const ids = ["m-gypsyshush", "m-gypsysearch", "m-veraannette", "m-veralidiia", "m-verasintea"];
    const section = getMediaSections("reels").find((entry) => entry.category === "eventArtwork");
    assert.deepEqual(section?.items.slice(-5).map((item) => item.id), ids);
    for (const id of ids) {
      const item = mediaItems.find((entry) => entry.id === id);
      if (!item) throw new Error(`Missing ${id}`);
      assert.equal(item.category, "eventArtwork");
      assert.equal(item.ratio, 9 / 16);
      assert.equal(getGroup(item), "reels");
      assert.ok(item.videoUrl.endsWith(".mp4"));
      assert.ok(item.posterUrl.endsWith(".jpg"));
    }
  });
  test("both uploaded Vera videos are event-artwork reels", () => {
    for (const id of ["m-verajordan", "m-veraandor"]) {
      const item = mediaItems.find((media) => media.id === id);
      assert.equal(item?.category, "eventArtwork");
      assert.equal(item?.ratio, 1080 / 1920);
      if (!item) throw new Error(`Missing ${id}`);
      assert.equal(getGroup(item), "reels");
    }
  });
  test("matching reel categories stay together in the requested order", () => {
    assert.deepEqual(getMediaSections("reels").map((section) => section.category), [
      "promos", "venuePromos", "realEstateAds", "eventArtwork", "viralHooks", "viral", "shoots", "avatar", "videoEdits", "motionGraphics", "nationalDay",
    ]);
  });
  test("company and venue promos are separate", () => {
    assert.equal(mediaItems.find((item) => item.id === "m-room44reel")?.category, "venuePromos");
    assert.equal(mediaItems.find((item) => item.id === "m-4745")?.category, "promos");
  });
  test("the company mascot video belongs to company promos, not storytelling", () => {
    const item = mediaItems.find((media) => media.id === "m-amer");
    assert.equal(item?.category, "promos");
    if (!item) throw new Error("Missing m-amer");
    assert.equal(getGroup(item), "cinematic");
  });
  test("the second uploaded music video joins the Music Video section in cinematic", () => {
    const item = mediaItems.find((media) => media.id === "m-musicvideo2");
    if (!item) throw new Error("Missing m-musicvideo2");
    assert.equal(item.category, "musicVideo");
    assert.equal(item.ratio, 1920 / 1080);
    assert.equal(getGroup(item), "cinematic");
    const section = getMediaSections("cinematic").find((entry) => entry.category === "musicVideo");
    assert.deepEqual(section?.items.map((entry) => entry.id), ["m-musicvideo", "m-musicvideo2"]);
  });
  test("all three music promos are landscape cinematic pieces in their own section", () => {
    for (const id of ["m-musicpromo1", "m-musicpromo2", "m-musicpromo3"]) {
      const item = mediaItems.find((media) => media.id === id);
      if (!item) throw new Error(`Missing ${id}`);
      assert.equal(item.category, "musicPromo");
      assert.equal(item.ratio, 1920 / 1080);
      assert.equal(getGroup(item), "cinematic");
    }
    const section = getMediaSections("cinematic").find((entry) => entry.category === "musicPromo");
    assert.deepEqual(section?.items.map((item) => item.id), ["m-musicpromo1", "m-musicpromo2", "m-musicpromo3"]);
  });
  test("all ten uploaded viral marketing hooks belong to their own Reels section", () => {
    const section = getMediaSections("reels").find((entry) => entry.category === "viralHooks");
    assert.deepEqual(section?.items.map((item) => item.id), Array.from({ length: 10 }, (_, index) => `m-hook${String(index + 1).padStart(2, "0")}`));
    for (const item of section?.items ?? []) {
      assert.equal(item.ratio, 720 / 1280);
      assert.equal(getGroup(item), "reels");
    }
  });
  test("the four Spock videos are reels: one venue promo, three event artworks", () => {
    const venue = mediaItems.find((media) => media.id === "m-spockvenue");
    const artwork = mediaItems.find((media) => media.id === "m-spockartwork");
    const artwork2 = mediaItems.find((media) => media.id === "m-spockartwork2");
    const artwork3 = mediaItems.find((media) => media.id === "m-spockartwork3");
    if (!venue || !artwork || !artwork2 || !artwork3) throw new Error("Missing Spock entries");
    assert.equal(venue.category, "venuePromos");
    assert.equal(artwork.category, "eventArtwork");
    assert.equal(artwork2.category, "eventArtwork");
    assert.equal(artwork3.category, "eventArtwork");
    for (const item of [venue, artwork, artwork2]) {
      assert.equal(item.ratio, 720 / 1280);
      assert.equal(getGroup(item), "reels");
    }
    assert.equal(artwork3.ratio, 1080 / 1920);
    assert.equal(getGroup(artwork3), "reels");
  });
  test("the Spot DR ad is a portrait reel in Venue Promos", () => {
    const item = mediaItems.find((media) => media.id === "m-spotdr");
    if (!item) throw new Error("Missing m-spotdr");
    assert.equal(item.category, "venuePromos");
    assert.equal(item.ratio, 1080 / 1920);
    assert.equal(getGroup(item), "reels");
    const section = getMediaSections("reels").find((entry) => entry.category === "venuePromos");
    assert.deepEqual(section?.items.map((entry) => entry.id), ["m-room44reel", "m-spockvenue", "m-spotdr", "m-spocknewyear"]);
  });
  test("the uploaded Spock New Year video belongs to Venue Promos in Reels", () => {
    const item = mediaItems.find((media) => media.id === "m-spocknewyear");
    if (!item) throw new Error("Missing m-spocknewyear");
    assert.equal(item.category, "venuePromos");
    assert.equal(item.ratio, 720 / 1280);
    assert.equal(getGroup(item), "reels");
  });
  test("the uploaded motion graphics video belongs to its own Reels section", () => {
    const section = getMediaSections("reels").find((entry) => entry.category === "motionGraphics");
    assert.deepEqual(section?.items.map((item) => item.id), ["m-motiongraphics"]);
    assert.equal(section?.items[0]?.ratio, 720 / 1280);
  });
  test("both National Day greetings are portrait reels in their own section", () => {
    const section = getMediaSections("reels").find((entry) => entry.category === "nationalDay");
    assert.deepEqual(section?.items.map((item) => item.id), ["m-natlebanon", "m-natuae"]);
    for (const item of section?.items ?? []) {
      assert.ok(item.ratio < 1);
      assert.equal(getGroup(item), "reels");
    }
  });
  test("all four real estate ads are portrait reels in their own section", () => {
    const section = getMediaSections("reels").find((entry) => entry.category === "realEstateAds");
    assert.deepEqual(section?.items.map((item) => item.id), ["m-reintro", "m-re1ctrl", "m-reorionsky", "m-reetihad"]);
    for (const item of section?.items ?? []) {
      assert.equal(item.ratio, 1080 / 1920);
      assert.equal(getGroup(item), "reels");
    }
  });
  test("every production appears exactly once in its format's sections", () => {
    const grouped = ["cinematic", "reels"] as const;
    const ids = grouped.flatMap((group) => getMediaSections(group).flatMap((section) => section.items.map((item) => item.id)));
    assert.equal(ids.length, mediaItems.length);
    assert.equal(new Set(ids).size, mediaItems.length);
  });
});