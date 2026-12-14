
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync,} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

const reportsDir = path.join(projectRoot, 'reports');
const jsonReport = path.join(projectRoot, 'test-results', 'results.json');

const playwrightCli = path.join(projectRoot, 'node_modules', '@playwright', 'test', 'cli.js');

mkdirSync(reportsDir, { recursive: true });

function runTests(runNumber) {
  console.log(`\nTEST RUN ${runNumber}\n`);

  const htmlDestination = path.join(reportsDir, `html-run-${runNumber}`);

  try {
    rmSync(jsonReport, { force: true });
    rmSync(htmlDestination, { recursive: true, force: true });

    const result = spawnSync(
      process.execPath,
      [playwrightCli, 'test'],
      {
        cwd: projectRoot,
        stdio: 'inherit',
        env: {
          ...process.env,
          PW_HTML_REPORT_DIR: htmlDestination,
        },
      }
    );

    if (result.error) {
      console.error('Could not start Playwright:', result.error);
      return null;
    }

    if (!existsSync(jsonReport)) {
      console.error('JSON report not found:', jsonReport);
      return null;
    }

    const jsonDestination = path.join(reportsDir,`run-${runNumber}.json`);

    copyFileSync(jsonReport, jsonDestination);

    const report = JSON.parse(readFileSync(jsonDestination, 'utf8'));

    const stats = report.stats ?? {};

    const summary = {
      run: runNumber,
      passed: stats.expected ?? 0,
      failed: stats.unexpected ?? 0,
      skipped: stats.skipped ?? 0,
      flaky: stats.flaky ?? 0,
      htmlSaved: existsSync(htmlDestination),
      exitCode: result.status,
    };

    console.log('\nSaved JSON:', jsonDestination);
    console.log('Saved HTML:', htmlDestination);
    console.log('Summary:', summary);

    return summary;
  } catch (error) {
    console.error(`Run ${runNumber} failed:`, error);
    return null;
  }
}

const firstRun = runTests(1);
const secondRun = runTests(2);

console.log('\nFINAL SUMMARY\n');
console.table([firstRun, secondRun].filter(Boolean));

if (
  !firstRun || !secondRun || firstRun.exitCode !== 0 || secondRun.exitCode !== 0
    ) {process.exitCode = 1;}
