# Company Story — FileSure take-home

A fast, responsive filing explorer for the supplied fictional company, Tarangini Packaging Private Limited. The user can understand its financial trajectory and important filing events, inspect data-quality decisions, import another dataset and download the untouched JSON.

## Start locally

Requirements: Node.js 20+ for tests and Python 3 for serving. No install or build dependencies.

```sh
npm test
python -m http.server 4173
```

Open http://localhost:4173. On Windows, if `python` is unavailable, try `py -m http.server 4173`.
Use a server rather than double-clicking index.html because browser ES modules and local JSON fetches need HTTP.

## Architecture

```
data/filings.json  (unchanged source)
        |
        v
src/model.js      (pure parsing, validation, normalization, grouping)
        |
        v
Story view model  (unique dated events, financial-year series, issues)
        |
        v
src/app.js        (rendering, filtering, pagination, import/download)
        |
        v
index.html + styles.css
```

The model never mutates source data. The raw text is preserved separately for byte-for-byte download. The front end uses semantic HTML, responsive CSS and native JavaScript modules. No network services are required once static assets load. Imported data is processed in the browser, not uploaded to a server. Dynamic text is escaped. A static site is appropriate because this task uses one JSON file and has no login, database, or API requirement.

## Key design choices

- **Calendar filing year versus financial year:** timeline events use actual filing dates; financial charts use FY labels. Late filing dates do not shift accounts into the wrong financial year.
- **Unit normalization:** rupees / 100,000, lakhs unchanged, crores × 100. Both chart panels have separately labeled scales; revenue and profit remain legible even with very different magnitudes. Losses extend below zero. A gap is never zero.
- **Duplicate:** ID plus normalized record content (including date). Conflicting rows sharing an ID remain visible and are flagged.
- **Revision:** explicit revised filings take priority; otherwise newest filing selected with a warning when competing accounts exist. Equally dated conflicting accounts are withheld. All versions remain in dated history and the raw download.
- **Chronology:** date formats are validated and date sorting is independent of file order. Same-date events retain a deterministic source order in the model.
- **Loan anomaly:** matching lender and amount identify an apparent chronology conflict. Both dates retained; no balance or legal conclusion inferred.
- **Anomalous revenue:** a >=90% dip and >=10× rebound in adjacent observed FYs is flagged. It is only a transparent heuristic, not proof of an error. Values are retained, not guessed or multiplied.
- **Invalid and absent data:** malformed top-level structure is rejected without replacing the current story. Invalid records are excluded from dated views and explained; missing financial fields stay null. No assumption of legal noncompliance.
- **Long data:** 50 dated events per page, 8 findings per page, 12 FYs per chart view; maximum 20,000 input records / 10 MB. Limits fail explicitly rather than hanging on unlimited input.

## Supplied sample verification

- 19 source rows, 18 unique dated filings.
- S1081 duplicate (DD/MM/YYYY / ISO date).
- FY 2016–17 revenue ₹18.4 lakh; loss ₹3.1 lakh.
- FY 2020–21 accounts absent.
- FY 2021–22 revised S1171 revenue ₹412.9 lakh, profit ₹29.8 lakh; original S1166 remains in history.
- S1190 repayment (2019-06-30) precedes S1102 registration (2020-01-20).
- FY 2022–23 revenue ₹638 lakh and profit ₹54 lakh.
- FY 2023–24 revenue ₹8.91 lakh and profit ₹0.77 lakh, flagged but unaltered.
- FY 2024–25 revenue ₹1,124.6 lakh (₹11.246 crore), profit ₹102.3 lakh (₹1.023 crore). Latest YoY growth withheld because FY 2023–24 is flagged.
- Two loss years (FY 2016–17 and 2019–20).
- Three outstanding data warnings; the other findings document automatic handling.

All entities and amounts in the supplied source are fictional. No external company data or status was inferred.

## Testing

`npm test` uses the built-in Node.js test runner to cover the supplied dataset, dates, FY parsing, mixed units, revision, duplicate conflict, missing and invalid values, loss/zero values, original preservation, sorting, large files, and an invalid root. CI runs these tests for pushes and pull requests.

Browser layout / interaction checks should be repeated in desktop Chrome and a phone-sized viewport before submitting. Try invalid JSON, empty filings, loan filtering, exact JSON download, FY unit switching and data-quality filter. Check that the chart's missing and suspect values are distinguishable.

## Deployment

All files are static and work without installing a package. For GitHub Pages, push the project into a new public GitHub repository, then Settings → Pages → Deploy from a branch → main / (root). Alternatively drag the unzipped project folder into Netlify Drop. Check the published link in an incognito window.

## AI chat requirement

The `ai-chats/` directory is intentionally empty except for a placeholder. Export the **complete, unedited** chat with a browser export extension, place the actual Markdown file(s) there, inspect them, and commit them. Do not replace the export with a summary or a recreated chat. Record the required video yourself, using the running page rather than a script. The project is only complete for submission after the required chat exports, public code repository and video are provided.
