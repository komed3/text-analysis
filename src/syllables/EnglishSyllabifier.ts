import type { Nucleus } from '../types/syllables';
import { Syllabifier } from './Syllabifier';


const silentEnding = /[b-df-hj-np-tv-z]e$/iu;
const silentEndingExceptions = /(?:le|ye|ue|oe|ee)$/iu;


export class EnglishSyllabifier extends Syllabifier {
  protected readonly vowels = /eau|igh|ai|ay|au|aw|ea|ee|ei|ey|ie|oa|oe|oi|oo|ou|ow|ue|ui|oy|[aeiouy]/giu;
  protected readonly onsets = [
    'spl', 'spr', 'squ', 'str', 'scr', 'shr', 'thr', 'bl', 'br', 'ch', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr',
    'ph', 'pl', 'pr', 'sc', 'sh', 'sk', 'sl', 'sm', 'sn', 'sp', 'st', 'sw', 'th', 'tr', 'tw', 'wh', 'wr'
  ];

  protected override adjustNuclei ( word: string, nuclei: Nucleus[] ) : void {
    if ( nuclei.length > 1 && silentEnding.test( word ) && ! silentEndingExceptions.test( word ) )
      if ( nuclei[ nuclei.length - 1 ].end === word.length ) nuclei.pop();
  }
}
