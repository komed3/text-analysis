import type { ISyllabifier, Nucleus } from '../types/syllables';


export abstract class Syllabifier implements ISyllabifier {
  protected abstract readonly vowels: RegExp;
  protected abstract readonly onsets: readonly string[];

  protected adjustNuclei ( word: string, nuclei: Nucleus[] ) : void {}
}