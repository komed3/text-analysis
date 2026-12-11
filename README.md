# Textprobe

`textprobe` is a TypeScript library for text analysis. It provides text segmentation, syllabification, text and syllable metrics, readability scores and reading duration estimates. Segmenters and syllabifiers can be replaced with custom implementations.

- **[Text segmentation](#segmentation)** – paragraphs, sentences, words, numbers and graphemes.
- **[Syllabification](#syllabification)** – heuristic syllable recognition for English and German.
- **[Text metrics](#text-metrics)** – character counts, word frequencies, length distributions and statistical measures.
- **[Syllable metrics](#syllable-metrics)** – syllable counts, distributions and monosyllabic or polysyllabic word counts.
- **[Readability metrics](#readability-metrics)** – Flesch Reading Ease, Flesch-Kincaid, LIX, WSTF and other indices.
- **[Reading duration](#reading-duration)** – estimates based on reading speed and optional pauses.
- **Custom implementations** – support for user-defined segmenters and syllabifiers.


## Installation

The package requires **Node.js 18 or later**.

```bash
npm install textprobe
```


## Usage

`textprobe` supports both a default export and named exports. The default export provides access to the `Probe` class and public modules; named exports allow individual imports.

### ESM

```js
import textprobe, { Probe, probe } from 'textprobe';

// Default export
const analysis = new textprobe( 'Hello world!' );

// Named export
const namedAnalysis = new Probe( 'Hello world!' );

// Convenience function
const result = probe( 'Hello world!' );

console.log( analysis.stats.text.words.count );
console.log( analysis.readability );
console.log( analysis.tree() );
```

### CommonJS

```js
const textprobe = require( 'textprobe' ).default;
const { Probe, probe } = require( 'textprobe' );

// Default export
const analysis = new textprobe( 'Hello world!' );

// Named export
const namedAnalysis = new Probe( 'Hello world!' );

// Convenience function
const result = probe( 'Hello world!' );

console.log( analysis.stats.text.words.count );
console.log( analysis.readability );
console.log( analysis.tree() );
```

### Browser Bundle

The browser bundle exposes the default export as `textprobe`, including individual modules as static properties.

```html
<script src="https://cdn.jsdelivr.net/npm/textprobe@1.0.0/dist/bundle.js"></script>
<script>
  const analysis = new textprobe( 'Hello world!' );

  console.log( analysis.stats.text.words.count );
  console.log( analysis.readability );
  console.log( analysis.tree() );
</script>
```


## Text Parsing

`TextParser` splits text into paragraphs, sentences, words and graphemes. The resulting `ParserResult` contains the original text and the corresponding segment arrays.

```js
import { TextParser } from 'textprobe';

const parser = new TextParser();
const result = parser.parse( 'Hello world! This is an example.' );

console.log( result.words );
```

### Segmentation

Each segment is represented by a `Segment` object:

| Property | Description |
| --- | --- |
| `type` | Segment type (`SegmentType`) |
| `text` | Original segment text |
| `start` | Start position in the input text |
| `end` | End position in the input text |
| `length` | Segment length |
| `wordLike` | Optional flag indicating word-like segments |

`SegmentType` distinguishes the following types:

- `paragraph`, `sentence`, `word`, `number`
- `punctuation`, `whitespace`, `symbol`, `emoji`
- `mark`, `format`, `control`
- `private`, `surrogate`, `unassigned`, `other`

The built-in segmenters are:

| Segmenter | Identifier | Description |
| --- | --- | --- |
| `ParagraphSegmenter` | `paragraph` | Splits text at blank lines while preserving single line breaks. |
| `SentenceSegmenter` | `sentence` | Splits text into sentences, retaining following whitespace. |
| `WordSegmenter` | `word` | Identifies words, numbers, punctuation and whitespace. |
| `GraphemeSegmenter` | `grapheme` | Splits text into Unicode grapheme clusters. |

The sentence, word and grapheme segmenters use `Intl.Segmenter` and accept locale options. The paragraph segmenter uses its own line-break detection.

#### Options

`ParserOptions` allows individual segmenters to be replaced and a locale to be specified for the built-in segmenters.

```js
class MyParaphaphSegmenter { ... }

const parser = new TextParser( {
  options: { locale: 'de' },
  segmenters: {
    paragraph: MyParaphaphSegmenter
  }
} );
```

The available locale option accepts a locale string or an array of locale strings. If omitted, the runtime's default locale is used.

#### Custom Segmenters

Custom segmenters implement the `ISegmenter` interface. Its `segment()` method receives the input text and returns a readonly array of `Segment` objects.

```ts
import type { ISegmenter, Segment } from 'textprobe';

class CustomSegmenter implements ISegmenter {
  public segment ( text: string ) : readonly Segment[] {
    // Return segments with their types and positions.
    return [];
  }
}
```

A custom segmenter can be supplied as a class or an existing instance:

```js
const parser = new TextParser( {
  segmenters: {
    word: CustomSegmenter
  }
} );
```

#### Segmenter Resolver

`resolveSegmenter()` resolves a segmenter identifier, class or instance to an `ISegmenter` instance.

```js
import { resolveSegmenter } from 'textprobe';

const segmenter = resolveSegmenter( 'word' );
const custom = resolveSegmenter( CustomSegmenter );
```

The built-in identifiers are `paragraph`, `sentence`, `word` and `grapheme`. The `SEGMENTER` export provides the corresponding factory functions.

### Syllabification

`Syllabifier` is the abstract base class for the built-in syllabifiers. `EnglishSyllabifier` and `GermanSyllabifier` provide heuristic syllable recognition for their respective languages.

The `ISyllabifier` interface defines two methods:

- `syllabify( word )` returns a `SyllableResult` for a single word.
- `each( segments, options )` returns an iterator over the syllabified segments.

```js
import { EnglishSyllabifier } from 'textprobe';

const syllabifier = new EnglishSyllabifier();
const result = syllabifier.syllabify( 'example' );

console.log( result.syllables.map( syllable => syllable.text ) );
console.log( result.count );
```

#### Syllable Types

A `Syllable` contains the following properties:

| Property | Description |
| --- | --- |
| `text` | Syllable text |
| `start` | Start position relative to the word |
| `end` | End position relative to the word |
| `length` | Syllable length |

`SyllableResult` describes the result for a single word:

| Property | Description |
| --- | --- |
| `word` | Original word |
| `start` | Start position of the word in the input text |
| `syllables` | Array of `Syllable` objects |
| `count` | Number of syllables |

`SyllableIterator` is an iterable of `SyllableResult` objects. The `each()` method uses it to process multiple segments while retaining their absolute positions in the input text.

By default, `each()` processes segments of type `word` and `number`. The `SyllabifierOptions.types` property can be used to specify other segment types.

```js
const syllables = syllabifier.each( parser.parse( 'Hello world 😀!' ).words, {
  types: [ 'word', 'emoji' ]
} );

for ( const result of syllables ) console.log( result.word, result.count );
```

#### Custom Syllabifiers

Custom syllabifiers implement `ISyllabifier` and provide both `syllabify()` and `each()`.

```ts
import type { ISyllabifier, SyllableResult, Segment, SyllabifierOptions, SyllableIterator } from 'textprobe';

class CustomSyllabifier implements ISyllabifier {
  public syllabify ( word: string ) : SyllableResult {
    // Return the syllables and their positions.
    return { word, start: 0, syllables: [], count: 0 };
  }

  public *each ( segments: readonly Segment[], options?: SyllabifierOptions ) : SyllableIterator {
    // Yield a SyllableResult for each supported segment.
  }
}
```

A custom syllabifier can be supplied as a class or an existing instance.

#### Syllabifier Resolver

`resolveSyllabifier()` resolves a syllabifier identifier, class or instance to an `ISyllabifier` instance.

```js
import { resolveSyllabifier } from 'textprobe';

const syllabifier = resolveSyllabifier( 'english' );
const custom = resolveSyllabifier( CustomSyllabifier );
```

The built-in identifiers are `english` and `german`. The `SYLLABIFIER` export provides the corresponding factory functions.

> [!NOTE]
> The built-in syllabifiers use heuristic rules and do not provide dictionary-based or phonetic syllabification. Their results are therefore approximate and may contain errors, particularly for exceptions and irregular pronunciations. Individual errors may partially average out when analyzing longer texts, but systematic deviations are possible. For applications requiring more accurate results, a custom syllabifier can be provided through the `ISyllabifier` interface.


## Tree Builder

The `Tree` class builds a hierarchical tree from a `ParserResult` and optional syllable results. The resulting structure represents the relationships between paragraphs, sentences, words, syllables and graphemes.

### Usage

A tree can be obtained directly from a `Probe` instance:

```ts
import { Probe } from 'textprobe';

const analysis = new Probe( 'Hello world!' );
const tree = analysis.tree();

console.log( tree );
```

Alternatively, the `Tree` class can be used with an existing parser result and syllable iterator:

```ts
import { TextParser, Tree, EnglishSyllabifier } from 'textprobe';

const result = new TextParser().parse( 'Hello world!' );
const syllables = new EnglishSyllabifier().each( result.words );
const tree = new Tree( result, syllables ).root;
```

The syllable iterator is optional. If omitted, the tree is built without syllable nodes.

### Structure

The tree has a single root node of type `text`. Its children represent the parsed segments. Nodes are nested according to their positions in the original text:

- Paragraphs contain sentences.
- Sentences contain words.
- Words can contain syllables.
- Graphemes represent the smallest segmented text units.

Each node retains its original text and position information. The builder uses the segment offsets to determine the hierarchy and adds the syllable offsets relative to their corresponding words.

### TreeNode

`TreeNode` describes a node in the tree:

| Property | Type | Description |
| --- | --- | --- |
| `type` | `SegmentType \| 'text' \| 'syllable'` | Node type |
| `text` | `string` | Text represented by the node |
| `start` | `number` | Start offset in the source text |
| `end` | `number` | End offset in the source text |
| `length` | `number` | Length of the text |
| `children` | `readonly TreeNode[]` | Nested child nodes |

The root node represents the complete input text and has the type `text`. Syllable nodes use the additional type `syllable`; all other node types correspond to the parser's `SegmentType`.

The tree and its child collections are exposed as readonly structures.


## Analysis

The `Probe` class provides access to text and syllable statistics through its `stats` property. Readability metrics are available through `readability`, while reading duration can be calculated using `duration()`.

```ts
const analysis = new Probe( 'Hello world!' );

console.log( analysis.stats.text );
console.log( analysis.stats.syllables );
console.log( analysis.readability );
console.log( analysis.duration() );
```

### Text Metrics

`TextMetrics` provides character, word, sentence and paragraph statistics based on the parser result.

```js
const result = new TextParser().parse( 'Hello world!' );
const metrics = new TextMetrics( result );

console.log( metrics.letters );
console.log( metrics.words.count );
console.log( metrics.honoresR() );
```

#### Properties

| Property | Type | Description |
| --- | --- | --- |
| `codeUnits` | `number` | Number of UTF-16 code units |
| `characters` | `number` | Number of graphemes |
| `letters` | `number` | Number of letters |
| `numbers` | `number` | Number of numeric graphemes |
| `whitespace` | `number` | Number of whitespace graphemes |
| `punctuation` | `number` | Number of punctuation graphemes |
| `symbols` | `number` | Number of symbol graphemes |
| `emoji` | `number` | Number of emoji graphemes |
| `lineBreaks` | `number` | Number of line breaks |
| `words` | `Metric` | Word count and length statistics |
| `sentences` | `Metric` | Sentence count and word-count statistics |
| `paragraphs` | `Metric` | Paragraph count and word-count statistics |
| `shortestWord` | `string` | Shortest word |
| `longestWord` | `string` | Longest word |
| `uppercase` | `number` | Number of uppercase letters |
| `uppercaseRatio` | `number` | Ratio of uppercase letters to all letters |
| `hasNumbers` | `boolean` | Whether the text contains numbers |

`Metric` contains the following numeric properties:

| Property | Description |
| --- | --- |
| `count` | Number of entries |
| `total` | Sum of their lengths |
| `average` | Average length |
| `median` | Median length |
| `min` | Minimum length |
| `max` | Maximum length |

#### Methods

| Method | Description |
| --- | --- |
| `wordLengthDistribution()` | Distribution of word lengths |
| `sentenceLengthDistribution()` | Distribution of sentence lengths in words |
| `paragraphLengthDistribution()` | Distribution of paragraph lengths in words |
| `wordFrequency()` | Word frequency map |
| `uniqueWords()` | List of unique words |
| `hapaxLegomena()` | Words occurring exactly once |
| `shortWords( max = 3 )` | Unique words up to the specified length |
| `longWords( min = 7 )` | Unique words from the specified length |
| `shortWordRatio( max = 3 )` | Ratio of words up to the specified length |
| `longWordRatio( min = 7 )` | Ratio of words from the specified length |
| `honoresR()` | Honoré's R statistic |

Length distributions map each length to its frequency. Word frequencies are case-insensitive and normalized to NFC. Word length is measured in graphemes; short- and long-word ratios consider all word occurrences, while the corresponding word-list methods return unique words.

Numeric segments are included in word statistics.

### Syllables Metrics

`SyllableMetrics` provides statistics about syllable counts, syllable lengths and the distribution of syllables across words.

```js
const result = new TextParser().parse( 'Hello world!' );
const syllables = new EnglishSyllabifier().each( result.words );
const metrics = new SyllableMetrics( syllables );

console.log( metrics.count );
console.log( metrics.monosyllabicWords() );
```

#### Properties

| Property | Type | Description |
| --- | --- | --- |
| `count` | `number` | Total number of syllables |
| `total` | `number` | Combined length of all syllables |
| `average` | `number` | Average syllable length |
| `median` | `number` | Median syllable length |
| `min` | `number` | Minimum syllable length |
| `max` | `number` | Maximum syllable length |
| `words` | `Metric` | Statistics for the number of syllables per word |
| `shortestSyllable` | `string` | Shortest syllable |
| `longestSyllable` | `string` | Longest syllable |

The `words` property uses the same `Metric` structure as the text metrics. Its values describe the number of syllables per word rather than word lengths.

#### Methods

| Method | Description |
| --- | --- |
| `syllableLengthDistribution()` | Distribution of syllable lengths |
| `syllablesPerWordDistribution()` | Distribution of syllable counts per word |
| `monosyllabicWords()` | Number of words with exactly one syllable |
| `polysyllabicWords( min = 3 )` | Number of words with at least the specified number of syllables |

Both distribution methods return a frequency map in which each key represents a length or syllable count and its value represents the corresponding frequency.

`polysyllabicWords()` defaults to a minimum of three syllables. Pass `2` to include two-syllable words.

### Readability Metrics

`ReadabilityMetrics` calculates readability scores based on text and syllable statistics.

```js
const result = new TextParser().parse( 'Hello world! This is an example text.' );
const syllables = new EnglishSyllabifier().each( result.words );
const textMetrics = new TextMetrics( result );
const SyllableMetrics = new SyllableMetrics( syllables );
const metrics = new ReadabilityMetrics( textMetrics, SyllableMetrics );

console.log( metrics.fleschReadingEase() );
console.log( metrics.lix() );
console.log( metrics.wstf() );
```

#### Methods

| Method | Description |
| --- | --- |
| `fleschReadingEase()` | Flesch Reading Ease score |
| `fleschDE()` | German Flesch Reading Ease variant |
| `fleschKincaid()` | Flesch-Kincaid Grade Level |
| `lix()` | LIX readability index |
| `wstf()` | Wiener Sachtextformel, returning four variants (WSTF 1–4) |
| `ari()` | Automated Readability Index |
| `colemanLiau()` | Coleman-Liau Index |
| `gunningFog()` | Gunning Fog Index |
| `smog()` | SMOG readability index |

The calculations use word and sentence counts, letter and character counts, syllable counts and word-length ratios. Methods return `0` when their required input is insufficient. `smog()` requires at least 30 sentences.

### Reading Duration

`ReadingDuration` estimates the time required to read a text based on its word count, reading speed and optional pauses. The result is returned in seconds.

The `Probe.duration()` method provides a convenience wrapper for this calculation.

```js
const result = new TextParser().parse( 'Hello world! This is an example text.' );
const metrics = new TextMetrics( result );
const duration = new ReadingDuration( metrics );

// Default reading speed: 200 words per minute
console.log( duration.calculate() );

// Custom reading speed and pauses
console.log( duration.calculate( {
  wordsPerMinute: 250,
  sentencePause: 1,
  paragraphPause: 2
} ) );
```

#### Method

| Method | Description |
| --- | --- |
| `calculate( options? )` | Calculates the estimated reading duration in seconds |

#### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `wordsPerMinute` | `number` | `200` | Reading speed in words per minute |
| `sentencePause` | `number` | `0` | Additional pause in seconds between sentences |
| `paragraphPause` | `number` | `0` | Additional pause in seconds between paragraphs |

The calculation adds the estimated reading time to the pauses between sentences and paragraphs. No pause is added before the first sentence or paragraph.


## High-level API

`Probe` provides the high-level interface for text analysis. Its constructor parses the input text, performs syllabification and initializes the corresponding metrics.

```ts
const analysis = new Probe( text, options );
```

The instance exposes three readonly properties and three analysis accessors:

- `text`: Original input string.
- `result`: The generated `ParserResult`, including the parsed segments.
- `syllables`: Syllable results for the parsed words and numbers.
- `stats`: Text and syllable metrics.
- `readability`: Readability metrics based on the text and syllable statistics.

### Configuration

`ProbeOptions` combines the configuration of the parser and syllabifier:

| Option | Description |
|---|---|
| `parser` | Parser options, including locale and custom segmenters. |
| `syllabifier` | Syllabifier identifier, class or instance. |
| `syllables` | Options passed to the syllabifier's `each()` method. |

The `parser` option accepts the `ParserOptions` configuration described in [Text Parsing](#text-parsing). It can be used to specify the locale and replace individual segmenters.

The `syllabifier` option accepts the built-in identifiers `english` and `german`, a custom syllabifier class or an existing instance. If omitted, `EnglishSyllabifier` is used.

The `syllables` option accepts `SyllabifierOptions`, which controls the segment types processed by the syllabifier.

### Instance Methods

The `Probe` instance provides access to the generated tree and reading duration:

| Method | Return type | Description |
|---|---|---|
| `tree()` | `TreeNode` | Creates the hierarchical tree from the parser and syllable results. |
| `duration( options? )` | `number` | Calculates the estimated reading duration in seconds. |

The `duration()` method accepts the same options as `ReadingDuration.calculate()`, including reading speed and optional sentence and paragraph pauses.

### Convenience Functions

`probe()` provides a functional alternative to constructing a `Probe` instance directly:

```ts
const analysis = probe( text, options );
```

It accepts the same inputs and options as the `Probe` constructor and returns a `Probe` instance.

`factory()` creates a reusable analysis function with shared configuration:

```ts
const analyze = factory( {
  parser: { options: { locale: 'de' } },
  syllabifier: 'german'
} );

const analysis = analyze( text );
```

The returned function accepts an input string and creates a new `Probe` instance for each analysis. The configured options are reused across calls.


## Public Exports

The package entry point provides named runtime exports for all public components:

- **Core:** `Probe`, `probe`, `factory`.
- **Parsing:** `TextParser`, `Tree`.
- **Segmenters:** `ParagraphSegmenter`, `SentenceSegmenter`, `WordSegmenter`, `GraphemeSegmenter`.
- **Segmenter resolver and factory:** `resolveSegmenter`, `SEGMENTER`.
- **Syllabifiers:** `EnglishSyllabifier`, `GermanSyllabifier`.
- **Syllabifier resolver and factory:** `resolveSyllabifier`, `SYLLABIFIER`.
- **Analysis:** `TextMetrics`, `SyllableMetrics`, `ReadabilityMetrics`, `ReadingDuration`.

The TypeScript interfaces and types are also exported from the package entry point. They cover the public APIs for analysis metrics and options, parser results and configuration, probes, segments, syllabifiers and syllable results, and tree nodes.

The package provides separate entry points for CommonJS, ESM and the browser bundle. TypeScript declarations are included with the package.

### Default Export

`textprobe` is available as both a named export and the default export. It is the `Probe` class constructor extended with the other runtime exports as static properties.

```ts
import textprobe, { Probe, probe } from 'textprobe';

const analysis = new textprobe( 'Hello world!' );
const result = probe( 'Hello world!' );

const parser = new textprobe.TextParser();
const segmenter = new textprobe.SEGMENTER.word();
const syllabifier = new textprobe.SYLLABIFIER.english();
```

Named imports provide direct access to individual components. The default export provides access through the `textprobe` namespace and can also be used directly as the `Probe` constructor.


## License

This project is licensed under the MIT [License](./LICENSE) - see the LICENSE file for details.  
© Copyright 2026 Paul Köhler (komed3).
