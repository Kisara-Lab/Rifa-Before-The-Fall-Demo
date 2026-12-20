import type { StoryProject } from "./types";

/** Map only resource fields. Stable IDs, prose, links and authoring data stay intact. */
export function mapProjectResources(
  input: StoryProject,
  map: (path: string) => string,
): StoryProject {
  const p = structuredClone(input);
  const optional = (value: string | undefined) =>
    value === undefined ? undefined : map(value);
  p.resources.assetsBase = map(p.resources.assetsBase || "/assets/generated");
  p.resources.sceneRules?.forEach((r) => {
    r.asset = map(r.asset);
  });
  p.backdrops.forEach((a) => {
    a.src = map(a.src);
  });
  p.audio.forEach((a) => {
    a.src = map(a.src);
  });
  p.assets?.forEach((a) => {
    a.src = map(a.src);
  });
  p.gallery?.forEach((g) => {
    g.asset = map(g.asset);
  });
  p.materials.forEach((m) => {
    m.image = optional(m.image);
  });
  p.minigames?.forEach((m) => {
    m.src = optional(m.src);
  });
  p.sequences?.forEach((s) =>
    s.tracks.forEach((t) => {
      t.asset = optional(t.asset);
    }),
  );
  p.characters.forEach((c) => {
    c.portrait = optional(c.portrait);
    if (c.live2d) c.live2d.model = map(c.live2d.model);
    if (c.expressions)
      c.expressions = Object.fromEntries(
        Object.entries(c.expressions).map(([key, value]) => [key, map(value)]),
      );
  });
  p.titleScreen.music = optional(p.titleScreen.music);
  p.titleScreen.backdrop = optional(p.titleScreen.backdrop);
  if (p.media.opening) {
    p.media.opening.audio = optional(p.media.opening.audio);
    p.media.opening.lyrics = optional(p.media.opening.lyrics);
    p.media.opening.images = p.media.opening.images?.map(map);
  }
  if (p.media.ending) {
    p.media.ending.audio = optional(p.media.ending.audio);
    p.media.ending.lyrics = optional(p.media.ending.lyrics);
    p.media.ending.image = optional(p.media.ending.image);
    p.media.ending.images = p.media.ending.images?.map(map);
  }
  if (p.media.chapterMusic)
    p.media.chapterMusic = Object.fromEntries(
      Object.entries(p.media.chapterMusic).map(([key, value]) => [
        key,
        map(value),
      ]),
    );
  p.media.musicGallery?.forEach((m) => {
    m.src = map(m.src);
  });
  p.nodes.forEach((n) => {
    n.background = optional(n.background);
    n.parallax?.forEach((layer) => {
      layer.src = map(layer.src);
    });
    if (n.stemAudio) {
      n.stemAudio.inst = map(n.stemAudio.inst);
      n.stemAudio.vocal = map(n.stemAudio.vocal);
    }
    if (n.insertPerformance) {
      n.insertPerformance.audio.inst = map(n.insertPerformance.audio.inst);
      n.insertPerformance.audio.vocal = map(n.insertPerformance.audio.vocal);
      n.insertPerformance.stageCues.forEach((cue) => {
        cue.background = optional(cue.background);
      });
    }
    n.lines.forEach((l) => {
      l.image = optional(l.image);
      l.cg = optional(l.cg);
      l.voice = optional(l.voice);
    });
  });
  if (p.i18n) {
    p.i18n.locales.forEach((loc) => {
      loc.src = optional(loc.src);
    });
    if (p.i18n.packs) {
      Object.values(p.i18n.packs).forEach((pack) => {
        if (pack.nodes) {
          Object.values(pack.nodes).forEach((nodeOverlay) => {
            if (nodeOverlay.lines) {
              Object.values(nodeOverlay.lines).forEach((lineOverlay) => {
                lineOverlay.voice = optional(lineOverlay.voice);
              });
            }
          });
        }
      });
    }
  }
  return p;
}

export function deploymentResource(value: string, base: string): string {
  if (!value || base === "/" || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value))
    return value;
  const prefix = base.replace(/\/$/, "") + "/";
  if (value.startsWith(prefix)) return value;
  // Bare IDs resolve through registries or the mapped generated-assets base.
  if (!value.includes("/") && !/\.[a-z0-9]+(?:[?#]|$)/i.test(value))
    return value;
  return prefix + value.replace(/^\.?\//, "");
}
