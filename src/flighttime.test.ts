import { describe, expect, it } from "vitest";
import { flightMinutes, hoverCurrentA, packVoltage, packWh } from "./flighttime";

describe("flight time maths", () => {
  it("1500 mAh, 80 % usable, 20 A average → 3.6 min", () => {
    expect(flightMinutes(1500, 0.8, 20)).toBeCloseTo(3.6, 8);
  });
  it("pack voltage and energy", () => {
    expect(packVoltage(6, "lipo")).toBeCloseTo(22.2, 8);
    expect(packWh(1300, packVoltage(6, "lipo"))).toBeCloseTo(28.86, 2);
  });
  it("hover current from weight and efficiency: 700 g at 5 g/W on 22.2 V ≈ 6.31 A", () => {
    expect(hoverCurrentA(700, 5, 22.2)).toBeCloseTo(6.306, 3);
  });
  it("rejects nonsense", () => {
    expect(() => flightMinutes(1500, 1.2, 20)).toThrow();
    expect(() => packVoltage(0, "lipo")).toThrow();
  });
});
