/**
 * STANDALONE SCAFFOLDING — this is not Proso's port file.
 *
 * The pinned source `packages/extension/src/core/speech/spoken-plan.ts` imports
 * the type `WordTiming` from this module path (`../../ports/audio-generator.port`).
 * Proso's real port file is not part of the published closure and is not published
 * here. This file exists only so that the pinned, byte-identical sources type-check
 * and their tests run from a clean clone: it declares the one type the closure
 * imports, with exactly the members the closure reads.
 *
 * Provenance: written for this repository from the usage inside the pinned
 * `spoken-plan.ts`, whose `projectChunkWordTimings` takes `ReadonlyArray<WordTiming>`,
 * reads `startMs` and `endMs`, and returns objects carrying `word`, `startMs` and
 * `endMs`. It is not a copy of Proso's
 * `packages/extension/src/ports/audio-generator.port.ts`, which additionally declares
 * the audio-generation port, its request and result types and the chunked-synthesis
 * options — none of which this component uses.
 *
 * Licence: AGPL-3.0-or-later, like the rest of this repository.
 */

/** One spoken word with the millisecond bounds an engine reported for it. */
export interface WordTiming {
  readonly word: string;
  readonly startMs: number;
  readonly endMs: number;
}
