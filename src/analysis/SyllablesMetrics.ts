import type { SyllablesMetrics as ISyllablesMetrics } from '../types/analysis';
import { SyllableIterator } from '../types/syllables';


export class SyllablesMetrics implements ISyllablesMetrics {
  public constructor ( syllables: SyllableIterator ) {}
}
