import { describe, expect, it } from "vitest";
import { normalizeSearchText } from "@/lib/search";

describe("normalizeSearchText", () => {
  it("strips Vietnamese diacritics and folds đ/Đ to d", () => {
    expect(normalizeSearchText("Giao diện tối")).toBe("giao dien toi");
    expect(normalizeSearchText("  Đổi ngôn ngữ  ")).toBe("doi ngon ngu");
    expect(normalizeSearchText("Sao chép email")).toBe("sao chep email");
    expect(normalizeSearchText("Dự án tiêu biểu")).toBe("du an tieu bieu");
  });

  it("matches accented and unaccented Vietnamese queries against command haystacks", () => {
    const items = [
      {
        id: "action-theme",
        haystack: "Chuyển sang giao diện tối Light -> Dark theme dark light mode giao dien sang toi",
      },
      {
        id: "action-language",
        haystack: "Chuyển sang Tiếng Anh VI -> EN language locale song ngu ngon ngu vi en",
      },
      {
        id: "action-copy-email",
        haystack: "Sao chép email giakiet2210.work@gmail.com copy email mail contact sao chep",
      },
      {
        id: "nav-work",
        haystack: "Dự án #work work projects du an case studies",
      },
    ];

    const findIds = (query: string) => {
      const normalizedQuery = normalizeSearchText(query);
      return items
        .filter((item) => normalizeSearchText(item.haystack).includes(normalizedQuery))
        .map((item) => item.id);
    };

    expect(findIds("giao diện")).toEqual(["action-theme"]);
    expect(findIds("tối")).toEqual(["action-theme"]);
    expect(findIds("sáng")).toContain("action-theme");
    expect(findIds("ngôn ngữ")).toEqual(["action-language"]);
    expect(findIds("sao chép")).toEqual(["action-copy-email"]);
    expect(findIds("dự án")).toEqual(["nav-work"]);
    expect(findIds("du an")).toEqual(["nav-work"]);
  });
});
