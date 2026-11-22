import { describe, expect, it } from "vitest";
import { LANGUAGES, translate, type Language, type MessageKey } from "./i18n";

describe("interface languages", () => {
  it("offers English, Vietnamese, and Polish", () => {
    expect(LANGUAGES.map((language) => language.code)).toEqual(["en", "vi", "pl"]);
  });

  it.each(["vi", "pl"] as Language[])("translates dashboard navigation into %s", (language) => {
    expect(translate(language, "nav.dashboard")).not.toBe(translate("en", "nav.dashboard"));
  });

  it.each(["vi", "pl"] as Language[])("translates all five assessment questions into %s", (language) => {
    for (let number = 1; number <= 5; number += 1) {
      const key = `question.${number}` as MessageKey;
      expect(translate(language, key).length).toBeGreaterThan(20);
      expect(translate(language, key)).not.toBe(translate("en", key));
    }
  });
});
