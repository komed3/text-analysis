import type { ISyllablesMetrics, ITextMetrics } from '../types/analysis';


export class ReadabilityMetrics {
  public constructor (
    private readonly text: ITextMetrics,
    private readonly syllables: ISyllablesMetrics
  ) {}
}
