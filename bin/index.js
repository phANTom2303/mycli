#! /usr/bin/env node
import chalk from 'chalk';
import boxen from 'boxen';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import figlet from 'figlet';

function main() {
    const usage = chalk.magenta("\nUsage: mycli -w <word> \n"
        + boxen(chalk.green("\n" + "Displays a word with beautiful formatting" + "\n"), { padding: 1, borderColor: 'green', dimBorder: true }) + "\n");

    const argv = yargs(hideBin(process.argv))
        .usage(usage)
        .option("w", { alias: "word", describe: "Word to display", type: "string", demandOption: false })
        .help(true)
        .argv;

    if (argv.word == null && argv.w == null) {
        console.log(
            chalk.yellow(
                figlet.textSync('MyCLI', { horizontalLayout: 'full' })
            )
        );
        yargs(hideBin(process.argv)).showHelp();
        return;
    }

    const word = argv.w || argv.word;

    // Display the word with beautiful formatting
    console.log(boxen(
        chalk.magenta.bold(`✨ ${word.toUpperCase()} ✨`),
        {
            padding: 1,
            borderColor: 'magenta',
            borderStyle: 'double',
            align: 'center'
        }
    ));
}

main();
