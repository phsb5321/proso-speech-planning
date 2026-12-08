import { describe, expect, it } from '@jest/globals';

import {
  buildSpokenPlan,
  planLocaleFor,
  projectChunkWordTimings,
  protectedRangesOf,
} from '../../packages/extension/src/core/speech/spoken-plan';
import { findSpeechDateReplacements } from '../../packages/extension/src/core/speech/date-normalizer';
import { findSpeechNumberReplacements } from '../../packages/extension/src/core/speech/text-normalizer';
import { findSpeechAcronymReplacements } from '../../packages/extension/src/core/speech/acronym-normalizer';
import { compilePronunciations } from '../../packages/extension/src/core/speech/pronunciation-lexicon';
import type { PronunciationEntry } from '../../packages/extension/src/core/speech/pronunciation-lexicon';
import {
  estimateWordTimings,
  tokenizeWords,
} from '../../packages/extension/src/core/playback/word-timing-estimator';

/**
 * This file belongs to this repository; it is not part of the pinned Proso closure.
 * It pins the Brazilian Portuguese behaviour quoted in docs/exemplos-pt-BR.md, so the
 * documentation cannot drift from the published sources. Every expectation below was
 * observed on Proso revision be3f770fb8790e44421f9783d09f86c1b4ebcc5c.
 */

const lexiconEntry: PronunciationEntry = {
  id: 'exemplo-1',
  locale: 'all',
  match: 'Proso',
  spoken: 'prôso',
  matchMode: 'word',
  caseSensitive: false,
  enabled: true,
};

function evenTimings(text: string): Array<{ word: string; startMs: number; endMs: number }> {
  const words = text.match(/\S+/g) ?? [];
  return words.map((word, i) => ({ word, startMs: i * 100, endMs: i * 100 + 90 }));
}

describe('pt-BR examples quoted in the documentation', () => {
  it('speaks currency, percent and years', () => {
    expect(buildSpokenPlan('Custou R$ 1.234,50 ontem.', 'pt-BR').spokenText).toBe(
      'Custou mil duzentos e trinta e quatro reais e cinquenta centavos ontem.',
    );
    expect(buildSpokenPlan('Custou R$1.234,50', 'pt-BR').spokenText).toBe(
      'Custou mil duzentos e trinta e quatro reais e cinquenta centavos',
    );
    expect(buildSpokenPlan('O índice subiu 12,5% no ano.', 'pt-BR').spokenText).toBe(
      'O índice subiu doze vírgula cinco por cento no ano.',
    );
    expect(buildSpokenPlan('Em 2022 ele escreveu o relatório.', 'pt-BR').spokenText).toBe(
      'Em dois mil e vinte e dois ele escreveu o relatório.',
    );
    expect(buildSpokenPlan('O arquivo tem 1.024 linhas', 'pt-BR').spokenText).toBe(
      'O arquivo tem mil e vinte e quatro linhas',
    );
    expect(buildSpokenPlan('Ele tem 42 anos e mede 1,75 m', 'pt-BR').spokenText).toBe(
      'Ele tem quarenta e dois anos e mede um vírgula sete cinco m',
    );
    expect(buildSpokenPlan('A reunião começa às 14:30', 'pt-BR').spokenText).toBe(
      'A reunião começa às quatorze horas e trinta minutos',
    );
  });

  it('keeps the source text immutable and the alignment reversible', () => {
    const source = 'Custou R$ 1.234,50 ontem.';
    const plan = buildSpokenPlan(source, 'pt-BR');
    expect(plan.sourceText).toBe(source);
    expect(plan.revision).toBe('spoken-plan-v2');
    expect(plan.segments).toEqual([
      { spokenStart: 0, spokenEnd: 7, sourceStart: 0, sourceEnd: 7, kind: 'copy' },
      { spokenStart: 7, spokenEnd: 64, sourceStart: 7, sourceEnd: 18, kind: 'replace' },
      { spokenStart: 64, spokenEnd: 71, sourceStart: 18, sourceEnd: 25, kind: 'copy' },
    ]);
  });

  it('speaks a pt-BR slash date, and refuses the forms it cannot prove', () => {
    expect(buildSpokenPlan('A reunião foi em 05/12/2026', 'pt-BR').spokenText).toBe(
      'A reunião foi em cinco de dezembro de dois mil e vinte e seis',
    );
    expect(buildSpokenPlan('O evento é em 5/12/2026', 'pt-BR').spokenText).toBe(
      'O evento é em cinco de dezembro de dois mil e vinte e seis',
    );
    expect(
      buildSpokenPlan('O contrato vence em 31/12/2026 e não em 01/01/2027', 'pt-BR').spokenText,
    ).toBe(
      'O contrato vence em trinta e um de dezembro de dois mil e vinte e seis e não em um de janeiro de dois mil e vinte e sete',
    );
    // A sentence-final period right after the year blocks the date match.
    expect(findSpeechDateReplacements('A reunião foi em 05/12/2026.', 'pt-BR')).toEqual([]);
    expect(buildSpokenPlan('A reunião foi em 05/12/2026.', 'pt-BR').spokenText).toBe(
      'A reunião foi em 05/12/2026.',
    );
    // An impossible calendar date is refused rather than guessed.
    expect(findSpeechDateReplacements('A reunião foi em 32/13/2026', 'pt-BR')).toEqual([]);
    // The ISO form is an English rule; the pt-BR locale does not apply it.
    expect(findSpeechDateReplacements('Data: 2026-12-05', 'pt-BR')).toEqual([]);
  });

  it('spells initialisms and leaves acronym words alone', () => {
    expect(buildSpokenPlan('O PDF do INSS chegou pela URL.', 'pt-BR').spokenText).toBe(
      'O P D F do I N S S chegou pela U R L.',
    );
    expect(findSpeechAcronymReplacements('O PDF do INSS chegou pela URL.', 'pt-BR')).toEqual([
      { sourceStart: 2, sourceEnd: 5, spokenText: 'P D F', rule: 'acronym' },
      { sourceStart: 9, sourceEnd: 13, spokenText: 'I N S S', rule: 'acronym' },
      { sourceStart: 26, sourceEnd: 29, spokenText: 'U R L', rule: 'acronym' },
    ]);
    expect(buildSpokenPlan('A CAPES e a UNESCO publicaram o edital.', 'pt-BR').spokenText).toBe(
      'A CAPES e a UNESCO publicaram o edital.',
    );
  });

  it('never rewrites URLs or dotted version tokens', () => {
    const source = 'Veja https://exemplo.com.br/a?b=2022 e v1.2.3 desde 2022.';
    expect(protectedRangesOf(source)).toEqual([
      [5, 36],
      [39, 45],
    ]);
    expect(buildSpokenPlan(source, 'pt-BR').spokenText).toBe(
      'Veja https://exemplo.com.br/a?b=2022 e v1.2.3 desde dois mil e vinte e dois.',
    );
  });

  it('applies a user lexicon entry as a source-span edit', () => {
    expect(compilePronunciations('O Proso leu o texto.', 'pt-BR', [lexiconEntry])).toEqual([
      { sourceStart: 2, sourceEnd: 7, spokenText: 'prôso', rule: 'lexicon' },
    ]);
    expect(buildSpokenPlan('O Proso leu o texto.', 'pt-BR', [lexiconEntry]).spokenText).toBe(
      'O prôso leu o texto.',
    );
  });

  it('maps a language tag to a plan locale by primary subtag', () => {
    expect(planLocaleFor('pt-BR')).toBe('pt-BR');
    expect(planLocaleFor('en-US')).toBe('en');
    expect(planLocaleFor('de-DE')).toBeNull();
    expect(planLocaleFor(null)).toBeNull();
  });

  it('projects spoken timings back onto the printed tokens', () => {
    const plan = buildSpokenPlan('Custou R$ 1.234,50 ontem.', 'pt-BR');
    const projected = projectChunkWordTimings(
      evenTimings(plan.spokenText),
      plan,
      plan.spokenText,
      0,
    );
    expect(projected.map((timing) => timing.word)).toEqual(['Custou', 'R$', '1.234,50', 'ontem']);
    expect(projected[1]).toEqual({ word: 'R$', startMs: 100, endMs: 298 });
    expect(projected[2]).toEqual({ word: '1.234,50', startMs: 298, endMs: 1090 });
  });

  it('reports the replacement rules the normalizers prove', () => {
    expect(findSpeechNumberReplacements('Custou R$ 1.234,50 (12,5%).', 'pt-BR')).toEqual([
      {
        sourceStart: 7,
        sourceEnd: 18,
        spokenText: 'mil duzentos e trinta e quatro reais e cinquenta centavos',
        rule: 'currency',
      },
      {
        sourceStart: 20,
        sourceEnd: 25,
        spokenText: 'doze vírgula cinco por cento',
        rule: 'percent',
      },
    ]);
  });

  it('tokenizes and estimates timings deterministically', () => {
    expect(tokenizeWords('Custou R$ 1.234,50 ontem.')).toEqual([
      { word: 'Custou', charOffset: 0, charLength: 6 },
      { word: 'R', charOffset: 7, charLength: 1 },
      { word: '1', charOffset: 10, charLength: 1 },
      { word: '234', charOffset: 12, charLength: 3 },
      { word: '50', charOffset: 16, charLength: 2 },
      { word: 'ontem', charOffset: 19, charLength: 5 },
    ]);
    const estimated = estimateWordTimings('Custou R$ 1.234,50 ontem.', 2000, 'pt-BR');
    expect(estimated.map((timing) => timing.word)).toEqual([
      'Custou',
      'R',
      '1',
      '234',
      '50',
      'ontem',
    ]);
    expect(estimated[0]?.startTimeMs).toBe(0);
    expect(estimated[estimated.length - 1]?.endTimeMs).toBe(2000);
    expect(estimateWordTimings('Custou R$ 1.234,50 ontem.', 0, 'pt-BR')).toEqual([]);
  });
});
