export const TITLE = 'Multiverse Draft';
export const ATTRIBUTES = ['strength','speed','magic','combat','technology','intelligence','power'];
export const WEIGHTS = [0.15,0.10,0.15,0.15,0.10,0.10,0.25];
export const RARITIES = Object.freeze({Common:35,Uncommon:25,Rare:20,Epic:12,Legendary:6,Mythic:2});
export const DIFFICULTIES = ['Easy','Normal','Hard','Extreme','Multiversal'];
export const RANKS = [[95,'SS','Cosmic entity'],[90,'S','Godlike'],[80,'A','Legendary'],[70,'B','Elite superhuman'],[55,'C','Enhanced'],[40,'D','Human level'],[0,'E','Rookie']];
export const MAX_ROUNDS = ATTRIBUTES.length;
export const MAX_SKIPS = 1;


export const DIFFICULTY_OFFSETS = Object.freeze({"Easy":-6.05,"Normal":-0.86,"Hard":7.15,"Extreme":14.44,"Multiversal":2.11});
