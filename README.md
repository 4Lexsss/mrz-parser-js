# Passport and ID card MRZ parser

Paste the two or three lines from the bottom of a passport or ID card and get the fields back, with every check digit verified.

## Try it

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd mrz-parser-js
npm test
```

## Usage

```js
import { parseMrz } from "./src/index.js";

const result = parseMrz(
  "P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10",
  2026,
);
console.log(result);
```

Result:

```json
{
  "format": "TD3",
  "valid": true,
  "document_type": "P",
  "issuing_country": "UTO",
  "surname": "ERIKSSON",
  "given_names": "ANNA MARIA",
  "document_number": "L898902C3",
  "nationality": "UTO",
  "birth_date": "1974-08-12",
  "sex": "F",
  "expiry_date": "2012-04-15",
  "optional_data": "ZE184226B",
  "checks": {
    "document_number": true,
    "birth_date": true,
    "expiry_date": true,
    "optional_data": true,
    "composite": true
  },
  "errors": []
}
```

Or from the command line:

```bash
node bin/cli.js $'P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10'
```

## API

- `checkDigit(text)` - ICAO 9303 check digit (0-9) for a string of digits, capitals and '<'. null if a character is not allowed.
- `parseMrz(text, refYear = null)` - Parse an MRZ block. Returns the fields, the individual check results and a list of errors.

## What it does

- Detects the layout from the line count and length: TD1 (3 x 30, ID cards), TD2 (2 x 36) and TD3 (2 x 44, passports).
- Verifies the document number, date of birth, expiry date, optional data and composite check digits (weights 7-3-1).
- Turns YYMMDD into ISO dates. A birth year that would land in the future is read as 19xx, expiry dates are always 20xx.
- Splits the name field at the double filler and turns single fillers into spaces.

## Limits

- Long document numbers that spill into the optional field on TD1 cards are not unfolded.
- Passing the check digits only means the text is self-consistent. It does not prove the document is real, so pair it with a forensic check or an ID document SDK.
- MRV visa layouts are not handled.

## Contributing

The shared test cases live in `test/cases.json` and run with plain `node --test`. The same cases are used by the Python, Node and browser versions of this tool, so the three stay in step.

## Related tools

If you need more than the MRZ, FaceOnLive's ID document recognition SDK reads the MRZ, barcodes, QR codes and printed fields from an ID image and checks document authenticity, fully on-premise.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
