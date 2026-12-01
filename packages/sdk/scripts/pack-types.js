// Puts the SDK's type declarations next to every bundle CI uploads to the CDN, so a client such as GraFx Genie
// can fetch the declarations of the exact SDK version it runs from the CDN instead of from npm or GitHub Packages.
//
// Usage, after the build and after the bundles are copied into the upload folder:
//   node scripts/pack-types.js <upload folder>
//
// Writes types.tgz beside each main.js under the upload folder. The archive is laid out like the npm tarball:
// package/package.json, package/lib/src/**/*.d.ts and package/connector-types/src/**/*.d.ts.
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const sdkDir = path.join(__dirname, '..');
const DECLARATION_DIRS = ['lib/src', 'connector-types/src'];

if (!process.argv[2]) {
    console.error('Usage: node scripts/pack-types.js <upload folder>');
    process.exit(1);
}
const uploadDir = path.resolve(process.argv[2]);

const bundleDirs = fs
    .readdirSync(uploadDir, { recursive: true })
    .filter((file) => path.basename(file) === 'main.js')
    .map((file) => path.join(uploadDir, path.dirname(file)));
if (bundleDirs.length === 0) {
    throw new Error(`No main.js under ${uploadDir}: copy the bundles there before packing the types.`);
}
if (!fs.existsSync(path.join(sdkDir, 'lib/src/sdk.d.ts'))) {
    throw new Error('No lib/src/sdk.d.ts: build the SDK before packing the types.');
}

const staging = fs.mkdtempSync(path.join(os.tmpdir(), 'sdk-types-'));
try {
    const packageDir = path.join(staging, 'package');
    fs.mkdirSync(packageDir);
    fs.copyFileSync(path.join(sdkDir, 'package.json'), path.join(packageDir, 'package.json'));

    let declarations = 0;
    for (const dir of DECLARATION_DIRS) {
        for (const file of fs.readdirSync(path.join(sdkDir, dir), { recursive: true })) {
            if (!file.endsWith('.d.ts')) continue;
            const target = path.join(packageDir, dir, file);
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.copyFileSync(path.join(sdkDir, dir, file), target);
            declarations++;
        }
    }

    const archive = path.join(staging, 'types.tgz');
    // COPYFILE_DISABLE stops macOS tar from adding ._ metadata files when this runs locally.
    execFileSync('tar', ['-czf', archive, '-C', staging, 'package'], {
        env: { ...process.env, COPYFILE_DISABLE: '1' },
    });
    console.log(`Packed ${declarations} declaration files (${fs.statSync(archive).size} bytes)`);

    for (const dir of bundleDirs) {
        fs.copyFileSync(archive, path.join(dir, 'types.tgz'));
        console.log(`Wrote ${path.relative(process.cwd(), path.join(dir, 'types.tgz'))}`);
    }
} finally {
    fs.rmSync(staging, { recursive: true, force: true });
}
