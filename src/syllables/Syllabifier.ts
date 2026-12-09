import type { ISyllabifier } from '../types/syllables';


export abstract class Syllabifier implements ISyllabifier {
  protected abstract readonly vowels: RegExp;
  protected abstract readonly onsets: readonly string[];
}