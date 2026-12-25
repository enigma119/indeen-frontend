import { unzipSync } from "fflate";
import { expect, it } from "vitest";
import { zipVoices } from "./recording";

it("range chaque voix sous le nom de sa lettre", async () => {
  const zip = await zipVoices({
    ba: new Blob(["b"], { type: "audio/webm;codecs=opus" }),
    ta: new Blob(["t"], { type: "audio/mp4" }),
  });
  const files = unzipSync(new Uint8Array(await zip.arrayBuffer()));
  expect(Object.keys(files)).toEqual(["ba.webm", "ta.m4a"]);
  expect(new TextDecoder().decode(files["ta.m4a"])).toBe("t");
});
