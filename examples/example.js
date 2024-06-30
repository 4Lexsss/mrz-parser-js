import { parseMrz } from "../src/index.js";

const result = parseMrz(
  "P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10",
  2026,
);
console.log(result);
