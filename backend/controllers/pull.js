const fs = require('fs').promises;
const path = require('path');
const { s3, S3_BUCKET } = require('../config/aws-config');

async function pullRepo() {
    const repoPath = path.resolve(process.cwd(), '.Git');
    const commitsPath = path.join(repoPath, 'commits');

    try {
        const data = await s3.listObjectsV2({
            Bucket: S3_BUCKET,
            Prefix: 'commits/',
        }).promise();

        const objects = data.Contents;

        for (const object of objects) {
            const key = object.Key;

            //  skip folder placeholder
            if (key.endsWith('/')) continue;

            // Remove "commits/" prefix
            const relativePath = key.replace('commits/', '');

            const localPath = path.join(commitsPath, relativePath);

            // Ensure directory exists
            await fs.mkdir(path.dirname(localPath), { recursive: true });

            const fileContent = await s3.getObject({
                Bucket: S3_BUCKET,
                Key: key,
            }).promise();

            await fs.writeFile(localPath, fileContent.Body);

            console.log(`Downloaded: ${relativePath}`);
        }

        console.log("\n Pull completed successfully");

    } catch (error) {
        console.error("Unable to pull", error);
    }
}

module.exports = { pullRepo };