import type { SegmentType } from '../types/segment';


const whitespace = /^\p{White_Space}+$/u;
const emoji = /(?:\p{Emoji_Presentation}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\uFE0F|\u20E3)/u;
const format = /^\p{Cf}+$/u;
const control = /^\p{Cc}+$/u;
const number = /^\p{N}+$/u;
const punctuation = /^\p{P}+$/u;
const symbol = /^\p{S}+$/u;
const word = /^[\p{L}\p{M}]+$/u;
const mark = /^\p{M}+$/u;
const privateUse = /^\p{Co}+$/u;
const surrogate = /^\p{Cs}+$/u;
const unassigned = /^\p{Cn}+$/u;


export const classifySegment = ( { segment, isWordLike }: Intl.SegmentData ) : SegmentType => {}
