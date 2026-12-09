import type { ISyllabifier, SyllabificationResult } from '../types/syllabifier';
import { createSyllabificationResult } from './result';


const vowels = /ie|ei|ai|au|äu|eu|aa|ee|oo|[aeiouäöüy]/giu;

const onsets = [
  'sch', 'ch', 'ph', 'th', 'ck', 'tz', 'qu',
  'bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr',
  'kl', 'kr', 'pl', 'pr', 'tr', 'sp', 'st',
  'pf', 'gn', 'kn', 'sm', 'sn', 'sw'
];
