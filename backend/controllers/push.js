const fs = require('fs').promises;
const path = require('path');
const { s3, S3_BUCKET } = require('../config/aws-config');

// Recursive upload function
async function uploadRecursive(localPath, s3Key) {
    const stat = await fs.stat(localPath);

    if (stat.isDirectory()) {
        const items = await fs.readdir(localPath);

        for (const item of items) {
            await uploadRecursive(
                path.join(localPath, item),
                `${s3Key}/${item}`
            );
        }
    } else {
        const fileContent = await fs.readFile(localPath);

        await s3.upload({
            Bucket: S3_BUCKET,
            Key: s3Key,
            Body: fileContent,
        }).promise();

        console.log(`Uploaded: ${s3Key}`);
    }
}

async function pushRepo() {
    const repoPath = path.resolve(process.cwd(), '.Git');
    const commitsPath = path.join(repoPath, 'commits');
    const pushedFile = path.join(repoPath, 'pushed.json');

    try {
        // 🔥 Load pushed commits
        let pushed = [];
        try {
            const data = await fs.readFile(pushedFile, 'utf-8');
            pushed = JSON.parse(data);
        } catch {
            pushed = [];
        }

        const entries = await fs.readdir(commitsPath, { withFileTypes: true });

        for (const entry of entries) {
            if (!entry.isDirectory()) continue;

            const commitDir = entry.name;

            // 🔥 Skip already pushed commits
            if (pushed.includes(commitDir)) {
                console.log(`⏭️ Skipping: ${commitDir}`);
                continue;
            }

            const commitPath = path.join(commitsPath, commitDir);

            console.log(`\n Uploading commit: ${commitDir}`);

            await uploadRecursive(commitPath, `commits/${commitDir}`);

            //  Mark as pushed
            pushed.push(commitDir);
        }

        // Save pushed commits
        await fs.writeFile(pushedFile, JSON.stringify(pushed, null, 2));

        console.log("\n All commits are pushed to S3");

    } catch (error) {
        console.error("Error pushing to S3:", error);
    }
}

module.exports = { pushRepo };