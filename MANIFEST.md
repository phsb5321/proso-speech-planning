# Manifest

Every published file with its SHA-256, generated on 08/12/2026 from the working tree that was committed.

- Pinned Proso revision: `be3f770fb8790e44421f9783d09f86c1b4ebcc5c` — the eight pinned files are byte-identical to it.
- Licence: AGPL-3.0-or-later. `LICENSE` is the Proso root licence at that revision (34,523 bytes).
- Published files: 20 plus this manifest (21 tracked files in total).
- This file cannot contain its own hash; `SHA256SUMS` covers every other published file except itself and this
  manifest, and is checkable with `sha256sum -c SHA256SUMS`.

## Scaffolding

No file is published at Proso's port path `packages/extension/src/ports/audio-generator.port.ts`; Proso's own port
file is outside the published closure and is not published here. `scaffolding/standalone-types/ports/audio-generator.port.d.ts`
is a standalone declaration authored for this repository: it declares only the type `WordTiming` that the pinned
`spoken-plan.ts` imports, and it reproduces nothing else of Proso's port. The only lines it shares with that port
file are the bare JSDoc delimiters `/**`, ` *` and ` */`; no declaration or prose line occurs verbatim there.
`tsconfig.json` `rootDirs` resolves the pinned relative import to it; the import is type-only and emits no runtime
module.

## Files

| Path | SHA-256 | Origin |
|---|---|---|
| `.gitignore` | `e84489601ab66e26456637542ebe61603c35a8b2e09f2bf81a48822370d27711` | added by this repository |
| `LICENSE` | `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0` | Proso root licence |
| `README.md` | `2b4024c7e2842a36d3ec6375fb9466837c1c5745013c0805894091abd5c386e0` | added by this repository |
| `SHA256SUMS` | `94e41fd4c830ac4943ec8b85f352104b9852b962157f55a00aca04d07c7562ca` | added by this repository |
| `docs/exemplos-pt-BR.md` | `9efd686ff65a879b4c981b9edaae023ee3e894a3789ecad733bf3abf0eb3034b` | added by this repository |
| `docs/visao-geral.md` | `6a3da136bb1f253c2c42c9786a22f1aa4459f278b3c66e3ea143312c2eedd9b5` | added by this repository |
| `jest.config.cjs` | `02a40c518fecec2fef07732764e8fdf7cd5dd15ad3bd2c3d0c716187b76ba06f` | added by this repository |
| `package-lock.json` | `86f74b183fc1764c6ad0dc55dc7620a1dbaa28890c99d440179be1548e827345` | added by this repository |
| `package.json` | `f366219ba4794d4229fd0ac83bc2d67de39829bf407d98df165327212cf3154a` | added by this repository |
| `packages/extension/src/core/playback/word-timing-estimator.ts` | `ab2c847fa71f26da73b63301c72810f6fe909ef9009da125edf0a494f4282a31` | pinned Proso closure |
| `packages/extension/src/core/speech/acronym-normalizer.ts` | `a51b92568014e2181022e3a5995f3bcf1281e9f2174bc139f1b454f60721efe3` | pinned Proso closure |
| `packages/extension/src/core/speech/date-normalizer.ts` | `a286376cd56e7157597960773c322615597f2485e28d3df5e964a861273ce61d` | pinned Proso closure |
| `packages/extension/src/core/speech/pronunciation-lexicon.ts` | `99732df5d2c1b8df13e7683613bf52dc301ce86c21eac0188067875d1c00d033` | pinned Proso closure |
| `packages/extension/src/core/speech/spoken-plan.ts` | `7961d90be9d200fd25175f0620f59fdeb4f000b00a43bb27d45508839d0f4201` | pinned Proso closure |
| `packages/extension/src/core/speech/text-boundaries.ts` | `ad1fcb74527295de5be487700615696c9d02e5f9399768b036f2a117486a48ea` | pinned Proso closure |
| `packages/extension/src/core/speech/text-normalizer.ts` | `b244d7838b5a4405bddcc61245c60b002407798444752bf6a558dad7a21567ae` | pinned Proso closure |
| `packages/extension/tests/unit/core/speech/spoken-plan.test.ts` | `d2f4384c585a296633115ad982f0d6699141be5cb8fea4cd25b1474de10429bf` | pinned Proso closure |
| `scaffolding/standalone-types/ports/audio-generator.port.d.ts` | `98937a338a0b902ef91510b9c243521c1409a005c299d69e8270f4c38071d7bd` | standalone scaffolding |
| `tests/examples/pt-br-examples.test.ts` | `60778c9de656a53c443f562d67dd8c67c8036b998647a14651d10d2e55a78bc6` | added by this repository |
| `tsconfig.json` | `d170a32c9d70d88f3d4a47fb93b25d1e7fdc0447aa876743da3d856424b83a1a` | added by this repository |
