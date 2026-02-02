#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('skelsh')
  .description('CLI tool for skelsh component registry')
  .version('0.1.0');

program
  .command('add')
  .description('Add a component from the registry')
  .argument('<component>', 'Component name to add')
  .action((component: string) => {
    console.log(`Adding component: ${component}`);
    // TODO: Implement component addition logic
  });

program
  .command('init')
  .description('Initialize skelsh in your project')
  .action(() => {
    console.log('Initializing skelsh...');
    // TODO: Implement initialization logic
  });

program.parse();
