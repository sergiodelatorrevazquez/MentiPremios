import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { preguntas } from '../../../src/features/survey/domain/questions';
import { MULTIMEDIA_ASSET_PATHS, multimediaAssetRegistry } from '../../../src/features/survey/domain/multimediaRegistry';

const workspaceRoot = resolve(__dirname, '../../../');

describe('multimedia asset fallback', () => {
  it('keeps temporary survey options free of multimedia', () => {
    const mediaOptions = preguntas.flatMap((question) => question.opciones)
      .filter((option) => option.multimedia);

    expect(mediaOptions).toHaveLength(0);
  });

  it('never exposes multimedia options with an undefined source', () => {
    const mediaOptions = preguntas.flatMap((question) => question.opciones)
      .filter((option) => option.multimedia);

    expect(mediaOptions.every((option) => typeof option.multimedia?.src === 'string')).toBe(true);
  });

  it('registers all known paths and validates type, alt text, URL and file existence', () => {
    const registeredPaths = Object.keys(multimediaAssetRegistry);
    expect(registeredPaths.sort()).toEqual(Object.values(MULTIMEDIA_ASSET_PATHS).sort());

    for (const media of Object.values(multimediaAssetRegistry)) {
      expect(['imagen', 'video']).toContain(media.tipo);
      expect(media.src.trim().length).toBeGreaterThan(0);
      expect(existsSync(resolve(workspaceRoot, media.assetPath))).toBe(true);

      if (media.unavailable) {
        expect(media.assetPath).toBe('public/media-unavailable.svg');
        expect(media.src).toBe('/media-unavailable.svg');
        continue;
      }

      expect(media.assetPath).toMatch(/^src\/assets\//);
      expect(media.src).toMatch(/^\/(src\/assets\/.+\.(jpg|mp4)|assets\/.+\.[a-f0-9]+\.(jpg|mp4))$/);
      expect(media.assetPath)
        .toMatch(media.tipo === 'imagen' ? /\.(jpg|png|webp)$/ : /\.(mp4|webm|mov)$/);
    }
  });

  it('keeps avatar imagery out of the survey response catalog', () => {
    const catalogPaths = preguntas.flatMap((question) => question.opciones)
      .flatMap((option) => option.multimedia?.assetPath ?? []);
    expect(catalogPaths).not.toContain('src/assets/foto-amigos.jpg');
  });

  it('registers video files only as supported MP4 or WebM sources', () => {
    const videoEntries = Object.values(multimediaAssetRegistry)
      .filter((entry) => entry.tipo === 'video' && !entry.unavailable);

    for (const entry of videoEntries) {
      expect(entry.sources.length).toBeGreaterThan(0);
      expect(entry.sources.every((source) => (
        source.type === 'video/mp4' || source.type === 'video/webm'
      ))).toBe(true);
    }
  });
});