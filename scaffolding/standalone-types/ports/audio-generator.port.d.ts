/**
 * STANDALONE SCAFFOLDING — authored for proso-speech-planning. This is NOT Proso source.
 *
 * Why it exists: the pinned, byte-identical
 * `packages/extension/src/core/speech/spoken-plan.ts` begins with
 * `import type { WordTiming } from '../../ports/audio-generator.port';`. Proso's own port file at that module
 * path is outside the published closure and is deliberately not published here, so this repository declares the one
 * type the pinned source imports. Nothing else of Proso's port is reproduced: its audio-generation port, request and
 * result types and chunked-synthesis options are absent.
 *
 * How it resolves: `tsconfig.json` sets
 * `rootDirs: ["packages/extension/src", "scaffolding/standalone-types"]`, so TypeScript resolves the pinned
 * relative import to this file. The import is type-only and is erased at compile time, so no runtime module is
 * needed and this declaration file emits nothing. `npm run typecheck` proves the resolution; `npm test` proves the
 * pinned tests still run.
 *
 * The three members are exactly what the pinned source reads (`word`, `startMs`, `endMs`). The declaration is
 * written in this one-line form and the header uses its own wording, so the only lines this file shares with
 * Proso's port are bare JSDoc delimiter lines (the comment-open marker, bare star lines and the comment-close
 * marker); no declaration or prose line occurs verbatim in that port file.
 *
 * Licence: AGPL-3.0-or-later, like the rest of this repository.
 */
export type WordTiming = { readonly word: string; readonly startMs: number; readonly endMs: number };
