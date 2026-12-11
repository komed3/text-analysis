// --- segmentation ---

require( './segmentation/CustomSegmenter.test.cjs' );
require( './segmentation/GraphemeSegmenter.test.cjs' );
require( './segmentation/ParagraphSegmenter.test.cjs' );
require( './segmentation/SentenceSegmenter.test.cjs' );
require( './segmentation/WordSegmenter.test.cjs' );

// --- syllables ---

require( './syllables/CustomSyllabifier.test.cjs' );
require( './syllables/EnglishSyllabifier.test.cjs' );
require( './syllables/GermanSyllabifier.test.cjs' );

// --- parsing ---

require( './parsing/TextParser.test.cjs' );
require( './parsing/Tree.test.cjs' );

// --- analysis ---

require( './analysis/ReadabilityMetrics.test.cjs' );
require( './analysis/ReadingDuration.test.cjs' );
require( './analysis/SyllablesMetrics.test.cjs' );
require( './analysis/TextMetrics.test.cjs' );

// --- public API ---

require( './Probe.test.cjs' );
