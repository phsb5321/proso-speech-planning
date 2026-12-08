# Visão geral

Componente de **planejamento de texto falado alinhado à fonte** para síntese de voz (TTS), publicado a partir do
Proso, revisão `be3f770fb8790e44421f9783d09f86c1b4ebcc5c`. Sete módulos TypeScript, funções puras: sem rede, sem
DOM, sem `Intl`, sem `Date`, sem locale do ambiente e sem dependências de runtime.

## O que o componente faz

1. **Normaliza** o texto impresso para a forma que o motor de síntese deve receber (o *texto falado*): anos,
   moeda, porcentagem, decimais, horários, datas e siglas, mais um léxico de pronúncia definido pelo leitor.
2. **Mantém o alinhamento reversível** entre o texto falado e o texto impresso, em segmentos ordenados
   `copy`/`replace`, para que a marcação de palavras continue apontando para o token impresso.
3. **Projeta os tempos** devolvidos pelo motor de volta para os tokens impressos, com *fail-open*: quando os tempos
   não descrevem aquele texto, a projeção devolve uma lista vazia em vez de marcações deslocadas.
4. **Estima tempos de palavras** de forma determinística quando o provedor não os informa.

## Módulos publicados

| Arquivo | Papel | Exporta |
|---|---|---|
| `src/core/speech/spoken-plan.ts` | plano falado por parágrafo e projeção de tempos | `buildSpokenPlan`, `projectChunkWordTimings`, `projectCharTimings`, `planLocaleFor`, `protectedRangesOf`, `firstMatchesOf`, `SPOKEN_PLAN_REVISION`, tipos `SpokenPlan`/`SpokenSegment`/`SpokenPlanLocale` |
| `src/core/speech/text-normalizer.ts` | números → fala (inteiro, decimal, porcentagem, moeda, hora) | `findSpeechNumberReplacements`, tipos `SpeechNumberReplacement`/`SpeechNumberRule`/`SpeechNumberLocale` |
| `src/core/speech/date-normalizer.ts` | datas → fala | `findSpeechDateReplacements`, tipos `SpeechDateReplacement`/`SpeechDateLocale` |
| `src/core/speech/acronym-normalizer.ts` | siglas → fala por listas explícitas | `findSpeechAcronymReplacements`, `PRONOUNCE_AS_WORD`, `SPELL_LETTER_BY_LETTER` |
| `src/core/speech/pronunciation-lexicon.ts` | léxico literal do leitor | `compilePronunciations`, tipos `PronunciationEntry`/`PronunciationEdit`, limites `PRONUNCIATION_MAX_*` |
| `src/core/speech/text-boundaries.ts` | fronteiras Unicode (code points, marcas combinantes) | `codePointBefore`, `codePointAt`, `isStandaloneAt` |
| `src/core/playback/word-timing-estimator.ts` | tokenização e estimativa determinística de tempos | `tokenizeWords`, `hasSpeakableWords`, `estimateWordTimings`, tipos `EstimatedWordTiming`/`WordTimingBasis` |

Os caminhos acima são relativos a `packages/extension/`.

## Modelo de segmentos

`buildSpokenPlan(sourceText, locale, lexicon?)` devolve `{ sourceText, spokenText, locale, revision, segments }`.
Cada segmento é `{ spokenStart, spokenEnd, sourceStart, sourceEnd, kind }`, com `kind` em `'copy' | 'replace'` e
`sourceStart`/`sourceEnd` nulos quando o texto falado foi inserido sem um token de origem. O `sourceText` nunca é
alterado: a reversibilidade vem dos segmentos, não de uma reescrita do original.

## Invariantes

- **Conservadorismo:** uma forma que a gramática do locale não consegue provar é recusada por omissão, nunca
  adivinhada.
- **Proteção:** URLs e tokens de versão com pontos (`v1.2.3`, `chrome-1.2.3`) nunca são reescritos, nem por regra
  do léxico.
- **Sem relógio e sem locale do ambiente:** a matemática de calendário é feita com strings e números.
- **Fail-open na projeção:** cardinalidade diferente ou tempo fora de todos os segmentos devolve `[]`.
- **Léxico literal:** o léxico do leitor faz correspondência literal; não aceita expressões regulares.

## Limites observados nesta revisão

Todos verificados por `tests/examples/pt-br-examples.test.ts` (deste repositório) e documentados em
`docs/exemplos-pt-BR.md`:

- Uma data `dd/mm/aaaa` seguida imediatamente de ponto final **não** é reescrita: o ponto bloqueia o casamento.
- A forma ISO `aaaa-mm-dd` é uma regra do locale `en`; o locale `pt-BR` não a aplica.
- Uma data impossível (`32/13/2026`) é recusada.
- Siglas fora das duas listas são deixadas como estão; a checagem de "palavra isolada" usa fronteiras Unicode.
- O estimador de tempos é uma estimativa determinística, não uma medição do motor.

## Como rodar os testes

```sh
npm ci
npm test
```

Requer Node >= 20. O teste fixado do Proso
(`packages/extension/tests/unit/core/speech/spoken-plan.test.ts`) e o teste de exemplos deste repositório rodam
juntos. O Proso executa estas mesmas fontes, sem modificação, em um projeto `ts-jest` ESM; aqui elas são
transpiladas para CommonJS para que `npm test` funcione a partir de um clone limpo.
