# proso-speech-planning

Source-aligned spoken-text planning for text-to-speech, published from [Proso](https://proso.com.br).

Seven TypeScript modules that build the string a synthesis engine should receive (the *spoken text*) while
keeping a reversible alignment back to the printed source, plus a deterministic word-timing estimator. Pure
functions: no network, no DOM, no `Intl`, no `Date`, no ambient locale, no runtime dependencies.

- Documentation: [`docs/visao-geral.md`](docs/visao-geral.md) (overview, modules, invariants, observed limits)
- Brazilian Portuguese examples: [`docs/exemplos-pt-BR.md`](docs/exemplos-pt-BR.md)
- Integrity: [`MANIFEST.md`](MANIFEST.md) and [`SHA256SUMS`](SHA256SUMS)

## Licence

**AGPL-3.0-or-later.** [`LICENSE`](LICENSE) is the full licence text, byte-identical to the Proso root licence at
the pinned revision, and `package.json` declares `"license": "AGPL-3.0-or-later"`.

### What this licence does not settle

Stated plainly, because it must not be hidden:

- **Proso's Terms §13 still describes the managed speech server as proprietary.** That conflict is unchanged by
  this publication. This component is AGPL; the managed service terms are a separate surface. Nothing here
  relicenses Proso or any other product surface.
- **No counsel review exists** for this component.
- **The copyright-holder record for the alignment code is not established.**
- The pinned sources carry their own provenance notes: `spoken-plan.ts` records a transfer of Lectrice's SpokenRun
  idea (`tauri-pdf-reader src/lib/prosody-plan.ts`), narrowed to Proso's needs, and `text-normalizer.ts` records
  being ported from Lectrice (`tauri-pdf-reader src/lib/speech-normalization.ts`). The source audit behind this
  publication found no component-specific rights clearance.
- **Nothing in this repository claims rights clearance.**

## Provenance

The eight files below are published **byte-identical** to Proso revision
`be3f770fb8790e44421f9783d09f86c1b4ebcc5c`. No import, comment or byte in them was edited.

| File | SHA-256 |
|---|---|
| `packages/extension/src/core/speech/spoken-plan.ts` | `7961d90be9d200fd25175f0620f59fdeb4f000b00a43bb27d45508839d0f4201` |
| `packages/extension/src/core/playback/word-timing-estimator.ts` | `ab2c847fa71f26da73b63301c72810f6fe909ef9009da125edf0a494f4282a31` |
| `packages/extension/src/core/speech/acronym-normalizer.ts` | `a51b92568014e2181022e3a5995f3bcf1281e9f2174bc139f1b454f60721efe3` |
| `packages/extension/src/core/speech/date-normalizer.ts` | `a286376cd56e7157597960773c322615597f2485e28d3df5e964a861273ce61d` |
| `packages/extension/src/core/speech/pronunciation-lexicon.ts` | `99732df5d2c1b8df13e7683613bf52dc301ce86c21eac0188067875d1c00d033` |
| `packages/extension/src/core/speech/text-normalizer.ts` | `b244d7838b5a4405bddcc61245c60b002407798444752bf6a558dad7a21567ae` |
| `packages/extension/src/core/speech/text-boundaries.ts` | `ad1fcb74527295de5be487700615696c9d02e5f9399768b036f2a117486a48ea` |
| `packages/extension/tests/unit/core/speech/spoken-plan.test.ts` | `d2f4384c585a296633115ad982f0d6699141be5cb8fea4cd25b1474de10429bf` |

`LICENSE` is the Proso root licence at the same revision: 34,523 bytes, SHA-256
`0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`.

## Scaffolding disclosure

**No file is published at Proso's port path.** `packages/extension/src/ports/audio-generator.port.ts`
does not exist in this repository, and Proso's own port file is outside the published closure and is not published
here.

The pinned, byte-identical `spoken-plan.ts` starts with
`import type { WordTiming } from '../../ports/audio-generator.port';`. To make that unmodified import compile,
this repository ships one authored declaration file under a directory whose name cannot be mistaken for Proso
source:

```text
scaffolding/standalone-types/ports/audio-generator.port.d.ts
```

It declares only the type `WordTiming` with the three members the pinned source reads. It reproduces nothing else
of Proso's port — no audio-generation port, no request or result types, no chunked-synthesis options. Its
declaration is written in one line and its header in its own wording, so the only lines it shares with Proso's port
file are the bare JSDoc delimiters `/**`, ` *` and ` */`; no declaration or prose line occurs verbatim there.

It resolves because `tsconfig.json` sets
`rootDirs: ["packages/extension/src", "scaffolding/standalone-types"]`. The import is type-only, so it is erased
at compile time: no runtime module is needed, the declaration file emits nothing, and the pinned sources and their
tests stay byte-identical. `npm run typecheck` proves the resolution; `npm test` proves the pinned tests run.
`MANIFEST.md` marks the file as scaffolding.

## Files added by this repository

None of these come from Proso's closure:

- `scaffolding/standalone-types/ports/audio-generator.port.d.ts` — the scaffolding declaration described above
- `package.json`, `package-lock.json`, `tsconfig.json`, `jest.config.cjs`, `.gitignore`
- `README.md`, `MANIFEST.md`, `SHA256SUMS`, `docs/visao-geral.md`, `docs/exemplos-pt-BR.md`
- `tests/examples/pt-br-examples.test.ts` — this repository's own test, pinning the documented pt-BR behaviour

## Running the tests from a clean clone

```sh
git clone https://github.com/phsb5321/proso-speech-planning.git
cd proso-speech-planning
npm ci
npm test
```

Requires Node >= 20 (verified on Node 22 with npm 10). `npm run typecheck` additionally proves that the
scaffolding declaration resolves the pinned type-only import. `npm test` runs both suites:

- the pinned Proso test, `packages/extension/tests/unit/core/speech/spoken-plan.test.ts` (13 tests: identity and
  expansion, protected URLs and versions, locale mapping, chunked and char timing projection, fail-open cases);
- this repository's `tests/examples/pt-br-examples.test.ts`, which pins every example quoted in the documentation.

Proso runs these same unmodified sources inside an ESM `ts-jest` project; this repository transpiles them to
CommonJS so that `npm test` works from a clean clone. The sources themselves are untouched.

The pinned test does not cover dates, acronyms, the pronunciation lexicon or the timing estimator; the examples
test in this repository covers the pt-BR behaviour those modules show at this revision, and
`docs/visao-geral.md` lists the limits observed while doing so.
