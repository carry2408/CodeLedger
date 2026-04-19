const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");


// git command functions required from controllers 
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pushRepo } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");


// yargs to create commands for terminal call
yargs(hideBin(process.argv))
    .command("init", "To initialize a empty repository", {}, initRepo)

    .command(
        "add <file>",
        "To add file to repository",
        (yargs) => {
            yargs.positional("file", {
                describe: "File to be added",
                type: "string",
            });
        },
        (argv) => {
            addRepo(argv.file);
        },
    )
    .command('commit <message>', "To stage changes permenently", (yargs) => {
        yargs.positional("message", {
            describe: "Commit message ",
            type: 'string',
        })
    },
        (argv) => {
            commitRepo(argv.message);
        },)

    .command("push", "To push the changes to S3", {}, pushRepo)

    .command("pull", "To pull changes of folder from S3", {}, pullRepo)

    .command(
        "revert <commitID>",
        "To revert back to specific commit ",
        (yargs) => {
            yargs.positional('commitID', {
                describe: "revert back to commit with Id",
                type: 'string'
            })
        },
        (argv) => {
           revertRepo(argv.commitID);
        },
    )
    .demandCommand(1, "need atleast one command")
    .help().argv;
