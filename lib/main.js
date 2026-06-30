#!/usr/bin/env node

const { executeOssutil } = require('./executor');

const args = process.argv.slice(2);

try {
  executeOssutil(args);
} catch (error) {
  console.error(`错误: ${error.message}`);
  process.exit(1);
}