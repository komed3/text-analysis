import type { ParseResult } from '../types/parser';
import type { TextLengthStats, TextMetricsResult } from '../types/metrics/text';


const lineBreak = /\r\n|[\n\r\u2028\u2029]/gu;
