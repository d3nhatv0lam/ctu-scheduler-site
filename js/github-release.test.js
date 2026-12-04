import { describe, it, expect } from "vitest";
import { inferOsFromAsset } from "./github-release.js";

describe("inferOsFromAsset", () => {
  it("Nhận diện đúng gói Windows (.exe và win .zip) và không nhầm với darwin/osx", () => {
    expect(inferOsFromAsset("ctu-scheduler-win-Setup.exe")).toBe("windows");
    expect(inferOsFromAsset("ctu-scheduler-win-Portable.zip")).toBe("windows");
    expect(inferOsFromAsset("ctu-scheduler-win-arm64-Portable.zip")).toBe(
      "windows",
    );
    expect(inferOsFromAsset("ctu-scheduler-darwin-Portable.zip")).not.toBe(
      "windows",
    );
  });

  it("Nhận diện đúng gói macOS (.pkg, .dmg, osx/macos/darwin .zip)", () => {
    expect(inferOsFromAsset("ctu-scheduler-osx-Setup.pkg")).toBe("macos");
    expect(inferOsFromAsset("ctu-scheduler-osx.dmg")).toBe("macos");
    expect(inferOsFromAsset("ctu-scheduler-osx-Portable.zip")).toBe("macos");
    expect(inferOsFromAsset("ctu-scheduler-darwin-Portable.zip")).toBe("macos");
  });

  it("Nhận diện đúng gói Linux (.AppImage, .deb) và không phân biệt hoa thường", () => {
    expect(inferOsFromAsset("ctu-scheduler-linux.AppImage")).toBe("linux");
    expect(inferOsFromAsset("  CTU-Scheduler-Linux-arm64.AppImage  ")).toBe(
      "linux",
    );
    expect(inferOsFromAsset("ctu-scheduler_1.2.0_amd64.deb")).toBe("linux");
  });

  it("Trả về null cho file nội bộ Velopack, file lạ và giá trị không hợp lệ", () => {
    expect(inferOsFromAsset("RELEASES")).toBeNull();
    expect(inferOsFromAsset("ctu-scheduler-1.2.0-win-full.nupkg")).toBeNull();
    expect(inferOsFromAsset("releases.win.json")).toBeNull();
    expect(inferOsFromAsset("ctu-scheduler-win.blockmap")).toBeNull();
    expect(inferOsFromAsset("checksums.txt")).toBeNull();
    expect(inferOsFromAsset("unknown-archive.zip")).toBeNull();
    expect(inferOsFromAsset("")).toBeNull();
    expect(inferOsFromAsset("   ")).toBeNull();
    expect(inferOsFromAsset(null)).toBeNull();
    expect(inferOsFromAsset(undefined)).toBeNull();
  });
});
