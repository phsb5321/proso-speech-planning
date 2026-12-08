# Exemplos em português do Brasil

Todos os resultados abaixo foram **observados** executando o código publicado (revisão do Proso
`be3f770fb8790e44421f9783d09f86c1b4ebcc5c`) e são fixados por `tests/examples/pt-br-examples.test.ts`. Locale
usado: `'pt-BR'`.

## Moeda, porcentagem, anos e números

| Texto impresso | Texto falado |
|---|---|
| `Custou R$ 1.234,50 ontem.` | `Custou mil duzentos e trinta e quatro reais e cinquenta centavos ontem.` |
| `Custou R$1.234,50` | `Custou mil duzentos e trinta e quatro reais e cinquenta centavos` |
| `O índice subiu 12,5% no ano.` | `O índice subiu doze vírgula cinco por cento no ano.` |
| `Em 2022 ele escreveu o relatório.` | `Em dois mil e vinte e dois ele escreveu o relatório.` |
| `O arquivo tem 1.024 linhas` | `O arquivo tem mil e vinte e quatro linhas` |
| `Ele tem 42 anos e mede 1,75 m` | `Ele tem quarenta e dois anos e mede um vírgula sete cinco m` |
| `A reunião começa às 14:30` | `A reunião começa às quatorze horas e trinta minutos` |

## Datas

| Texto impresso | Texto falado |
|---|---|
| `A reunião foi em 05/12/2026` | `A reunião foi em cinco de dezembro de dois mil e vinte e seis` |
| `O evento é em 5/12/2026` | `O evento é em cinco de dezembro de dois mil e vinte e seis` |
| `O contrato vence em 31/12/2026 e não em 01/01/2027` | `O contrato vence em trinta e um de dezembro de dois mil e vinte e seis e não em um de janeiro de dois mil e vinte e sete` |

Formas recusadas, sem adivinhação:

| Texto impresso | Resultado | Motivo |
|---|---|---|
| `A reunião foi em 05/12/2026.` | inalterado | o ponto final logo após o ano bloqueia o casamento |
| `Data: 2026-12-05` | inalterado | a forma ISO é uma regra do locale `en` |
| `A reunião foi em 32/13/2026` | inalterado | data de calendário impossível |

## Siglas

| Texto impresso | Texto falado |
|---|---|
| `O PDF do INSS chegou pela URL.` | `O P D F do I N S S chegou pela U R L.` |
| `A CAPES e a UNESCO publicaram o edital.` | inalterado (lidas como palavras) |

As duas listas ficam em `acronym-normalizer.ts`: `SPELL_LETTER_BY_LETTER` (API, CPF, CNPJ, HTML, HTTP, USB, INSS,
LGPD, PDF, SQL, URL) e `PRONOUNCE_AS_WORD` (NASA, UNESCO, CAPES, FAPESP, JSON). Qualquer outra sequência em
maiúsculas é deixada como está.

## URLs e versões protegidas

```text
Veja https://exemplo.com.br/a?b=2022 e v1.2.3 desde 2022.
  → Veja https://exemplo.com.br/a?b=2022 e v1.2.3 desde dois mil e vinte e dois.
```

`protectedRangesOf` devolve `[[5, 36], [39, 45]]`: a URL e o token de versão ficam fora de qualquer reescrita.

## Léxico do leitor

Entrada `{ id: 'exemplo-1', locale: 'all', match: 'Proso', spoken: 'prôso', matchMode: 'word', caseSensitive: false, enabled: true }`:

```text
O Proso leu o texto.  →  O prôso leu o texto.
```

A edição compilada é `{ sourceStart: 2, sourceEnd: 7, spokenText: 'prôso', rule: 'lexicon' }`.

## Segmentos e projeção de tempos

Para `Custou R$ 1.234,50 ontem.` o plano devolve:

| kind | spokenStart | spokenEnd | sourceStart | sourceEnd |
|---|---:|---:|---:|---:|
| copy | 0 | 7 | 0 | 7 |
| replace | 7 | 64 | 7 | 18 |
| copy | 64 | 71 | 18 | 25 |

Com tempos uniformes sobre o texto falado (100 ms por palavra), `projectChunkWordTimings` devolve os tokens
impressos, com a expansão inteira atribuída ao token impresso:

| token impresso | startMs | endMs |
|---|---:|---:|
| `Custou` | 0 | 90 |
| `R$` | 100 | 298 |
| `1.234,50` | 298 | 1090 |
| `ontem` | 1100 | 1190 |

## Locale

`planLocaleFor('pt-BR') → 'pt-BR'`, `planLocaleFor('en-US') → 'en'`, `planLocaleFor('de-DE') → null`,
`planLocaleFor(null) → null`. Sem locale suportado, o plano é a identidade: `spokenText === sourceText` e
`segments === []`.
