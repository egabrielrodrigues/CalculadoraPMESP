import { describe, expect, it } from "vitest";
import { addMonths, addYears, daysBetween } from "@/domain/calculations/civil-date";

describe("datas civis", () => {
  it("preserva a precisão de ano bissexto", () => {
    expect(addYears("2020-02-29", 1)).toBe("2021-02-28");
    expect(daysBetween("2024-02-28", "2024-03-01")).toBe(2);
    expect(addMonths("2024-01-31", 1)).toBe("2024-02-29");
  });
});
