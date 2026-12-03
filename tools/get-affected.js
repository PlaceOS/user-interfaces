const { execFileSync } = require('node:child_process');
const fs = require('fs');
const ref = process.argv[2] || 'origin/develop';
const base = process.env.NX_BASE || 'HEAD~1';
const cmd = process.argv[3] || 'build';

// prints an object with keys {lint1: [...], lint2: [...], lint3: [...], test1: [...], .... build3: [...]}
try {
    console.log(JSON.stringify(commands(cmd)));
} catch (e) {
    console.error(`Could not determine affected ${cmd} projects:`, e.message);
    process.exitCode = 1;
}

function getFolders(root) {
    return fs
        .readdirSync(root, { withFileTypes: true })
        .filter(
            (dirent) => dirent.isDirectory() && !dirent.name.includes('-e2e'),
        )
        .map((dirent) => dirent.name);
}

function commands(target) {
    const release = ref.includes('release') || ref.includes('-prod');
    const apps = getFolders('apps');
    const libs = getFolders('libs');
    if (release) {
        const array = target === 'build' ? [apps] : [apps, libs];
        return array.flat();
    }
    const raw = execFileSync(
        'bunx',
        [
            'nx',
            'show',
            'projects',
            '--affected',
            `--withTarget=${target}`,
            '--json',
            `--base=${base}`,
        ],
        { encoding: 'utf8' },
    );
    const array = JSON.parse(raw).filter(
        (project) => !project.endsWith('-e2e'),
    );
    if (target === 'build') {
        return array.filter((_) => !libs.includes(_));
    }
    return array.flat();
}
