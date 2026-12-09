import { Syllabifier } from './Syllabifier';


export class GermanSyllabifier extends Syllabifier {
  protected readonly vowels = /ie|ei|ai|au|äu|eu|aa|ee|oo|[aeiouäöüy]/giu;
  protected readonly onsets = [
    'sch', 'ch', 'ph', 'th', 'ck', 'tz', 'qu', 'bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr',
    'kl', 'kr', 'pl', 'pr', 'tr', 'sp', 'st', 'pf', 'gn', 'kn', 'sm', 'sn', 'sw'
  ];
}
