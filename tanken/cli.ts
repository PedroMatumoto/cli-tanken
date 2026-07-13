#!/usr/bin/env bun
import { execSync } from 'child_process';

console.log(process.argv);

let args = process.argv.slice(2);
let flags = args.filter(arg => arg.startsWith('-'));
let positionalArgs = args.filter(arg => !arg.startsWith('-'));
let flagswithValues: Record<string, string | boolean> = {};
let booleanFlags = 

flags.forEach(flag => {
  const [rawKey, value] = flag.split('=');
  const key = rawKey.replace(/^-+/, ''); // remove um ou mais '-' do início
  flagswithValues[key] = value !== undefined ? value : true;
});

if (positionalArgs.length === 0) {
  console.error('Erro: nenhum argumento posicional foi informado.');
  process.exit(1);
}

console.log('Flags:', flagswithValues);
console.log('Positional Arguments:', positionalArgs);

// tentar executar comando de listar arquivos da pasta atual


try {
  const output = execSync('ls', { encoding: 'utf-8' });
  console.log('Arquivos na pasta atual:\n', output);
} catch (error) {
  console.error('Erro ao listar arquivos:', error);
}
