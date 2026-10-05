// Every speaking character of "The Last Drop". The names are the voiceover speakers (Story Script.txt / cast.json),
// so lip-sync and "look at whoever is talking" work by name.
export type Name =
  | "MAX"
  | "EMMA"
  | "MOM"
  | "DAD"
  | "WALLY"
  | "LADY"
  | "GRANDPA"
  | "BOY"
  | "GIRL"
  | "DROPLET"
  | "MR DRIP"
  | "MONSTER"
  | "FLOWER"
  | "WASTE MONSTER"
  | "TINY DROP";
export const ALL_NAMES: Name[] = ["MAX", "EMMA", "MOM", "DAD", "WALLY", "LADY", "GRANDPA", "BOY", "GIRL", "DROPLET", "MR DRIP", "MONSTER", "FLOWER", "WASTE MONSTER", "TINY DROP"];
// Speakers who say a line together
export const GROUPS: Record<string, Name[]> = {
  KIDS: ["MAX", "EMMA"],
  VILLAGE: ["MAX", "EMMA", "WALLY", "GIRL"],
  CROWD: ["DROPLET", "GIRL", "BOY", "LADY", "TINY DROP"],
  TOWN: ["MAX", "EMMA", "MOM", "DAD", "LADY", "GRANDPA", "BOY", "GIRL"],
  EVERYONE: ["MAX", "EMMA", "WALLY", "MOM", "DAD", "BOY", "GIRL", "LADY"],
};
