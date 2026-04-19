const fs = require('fs').promises;
const path = require('path');

async function initRepo() {
    const repoPath = path.resolve(process.cwd(), '.Git');
    const commitPath = path.join(repoPath, 'commits');

    try {
        await fs.mkdir(repoPath, { recursive: true });
        await fs.mkdir(commitPath, { recursive: true });
        await fs.writeFile(
            path.join(commitPath, 'config.json'),
            JSON.stringify({ bucket: process.env.S3_BUCKET }) 
        );
        console.log("Repository Initialized !");


    } catch (error) {
        console.error("Error : Initialization failed ", error);
    }


}

module.exports = { initRepo };