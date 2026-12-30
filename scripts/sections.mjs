export const SECTION_ID_PATTERN = /^[1-6][0-9]{4}$/;

export const sectionId = text => String(text??'').match(/^\[([1-6][0-9]{4})\]/)?.[1]??null;
export const localSectionNumber = id => Number(id)%10000;
export const sectionBase = id => Math.floor(Number(id)/10000)*10000;
export const chapterId = id => SECTION_ID_PATTERN.test(String(id))?String(Math.floor(Number(id)/100)*100):'';

export function gameSectionBase(gameId) {
  const number=String(gameId).match(/^bof([1-6])$/)?.[1];
  if(!number)throw new Error('Unknown section namespace.');
  return Number(number)*10000;
}
