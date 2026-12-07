const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const ref = process.argv[2] || 'origin/develop';
const baseSha = ref;
const cmd = process.argv[3] || 'build';

// Prints a JSON array of the projects to run `cmd` on. Fails when Nx fails,
// so that CI does not report success with an empty project list.
try {
    console.log(JSON.stringify(commands(cmd)));
} catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Failed to calculate affected ${cmd} projects: ${message}`);
    process.exitCode = 1;
}

function getFolders(root) {
    return fs
        .readdirSync(root, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name);
}

// Release refs run every project with the target. Other refs run only the
// projects affected since `ref`.
function commands(target) {
    const release = ref.includes('release') || ref.includes('-prod');
    const libs = getFolders('libs');
    const scope = release ? [] : ['--affected', `--base=${baseSha}~1`];
    const raw_result = execFileSync(
        'bunx',
        [
            'nx',
            'show',
            'projects',
            ...scope,
            `--withTarget=${target}`,
            '--json',
        ],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
    );
    const array = JSON.parse(raw_result);
    if (
        !Array.isArray(array) ||
        array.some((item) => typeof item !== 'string')
    ) {
        throw new TypeError('Nx returned an invalid project list');
    }
    const projects = array.filter((project) => !project.includes('-e2e'));
    if (target === 'build') {
        return projects.filter((project) => !libs.includes(project));
    }
    return projects;
}
