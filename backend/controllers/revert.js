const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const readdir = promisify(fs.readdir);
const copyFile = promisify(fs.copyFile);
const stat = promisify(fs.stat);

async function revertRepo(commitID) {
    const repoPath = path.resolve(process.cwd(), '.Git');
    const commitsPath = path.join(repoPath, 'commits');

    try {
        const commitDir = path.join(commitsPath, commitID);
        const files = await readdir(commitDir);

        const parentDir = path.resolve(repoPath, '..');

        for (const file of files) {
            //  skip metadata
            if (file === 'commit.json') continue;

            const src = path.join(commitDir, file);
            const dest = path.join(parentDir, file);

            const fileStat = await stat(src);

            // copy only files (safe fix)
            if (fileStat.isFile()) {
                await copyFile(src, dest);
            }
        }

        console.log(`Commit ${commitID} reverted successfully`);

    } catch (error) {
        console.error("Unable to revert", error);
    }
}

module.exports = { revertRepo };