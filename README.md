# Torvon/Scan Action demo

A small project to try [Torvon/Scan Action](https://github.com/TorvonHQ/scan-action). The code in
`src/` uses cryptography on purpose, so that the scan has something to report. Do not copy it into
a real project.

## What to check after a run

| Where | Expected |
|---|---|
| **Actions** tab, job summary | A table with the number of findings per severity |
| Run page, annotations | Findings pointing to lines in `src/` |
| **Security** tab, code scanning | Alerts for the same findings |
| Run page, artifacts | The CBOM and the SARIF report, one set per operating system |

## Try a pull request

1. Create a branch and add a line that uses cryptography to one file in `src/`.
2. Open a pull request.
3. The annotations for the file you changed should be listed first.

## Try the gate

Add `fail-on: high` under `with:` in `.github/workflows/torvon.yml`. If the scan reports a finding
of that severity or above, the job fails after producing all the reports.
