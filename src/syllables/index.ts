import { EnglishSyllabifier } from './EnglishSyllabifier';
import { GermanSyllabifier } from './GermanSyllabifier';


const factory = {
  english: () => new EnglishSyllabifier(),
  german: () => new GermanSyllabifier()
} as const;


export { EnglishSyllabifier, GermanSyllabifier };
export default factory;
