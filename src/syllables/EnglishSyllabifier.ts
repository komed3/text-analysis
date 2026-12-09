import { Syllabifier } from './Syllabifier';


const silentEnding = /[b-df-hj-np-tv-z]e$/iu;
const silentEndingExceptions = /(?:le|ye|ue|oe|ee)$/iu;
