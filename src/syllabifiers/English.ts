import type { ISyllabifier, SyllabificationResult } from '../types/syllabifier';
import { createSyllabificationResult } from './result';


const vowels = /eau|igh|ai|ay|au|aw|ea|ee|ei|ey|ie|oa|oe|oi|oo|ou|ow|ue|ui|oy|[aeiouy]/giu;

const onsets = [
  'spl', 'spr', 'squ', 'str', 'scr', 'shr', 'thr',
  'bl', 'br', 'ch', 'cl', 'cr', 'dr', 'fl', 'fr',
  'gl', 'gr', 'ph', 'pl', 'pr', 'sc', 'sh', 'sk',
  'sl', 'sm', 'sn', 'sp', 'st', 'sw', 'th', 'tr',
  'tw', 'wh', 'wr'
];


export class English implements ISyllabifier {
  public syllabify ( word: string ) : SyllabificationResult {
    if ( ! word ) return createSyllabificationResult( word, [] );
  }
}
