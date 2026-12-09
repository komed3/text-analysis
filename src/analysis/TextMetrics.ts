import type { ParserResult } from '../types/parser';


const emptySentence = /^\s*$/u;
const lineBreak = /\r\n|[\n\r\u2028\u2029]/gu;
