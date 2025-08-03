import inquirer from 'inquirer';
import { generateAddressFromPrivateKey } from './src/getAddressFromPrivateKey.ts';
import { generatePrivateKeyFromSeedPhrase } from './src/getPrivateKeyFromSeedPhrase.ts';

async function main(): Promise<void> {
  while (true) {
    const { choice } = await inquirer.prompt([{ 
      type: 'list',
      name: 'choice',
      message: 'Select an option:',
      choices: [
        'Get private key from seed phrase',
        'Get address from private key',
        'Exit'
      ]
    }]);

    if (choice === 'Exit') break;

    switch (choice) {
      case 'Get private key from seed phrase':
        await generatePrivateKeyFromSeedPhrase(
          './data/input/seed_phrase.txt',
          './data/output/evm_private_key.txt'
        );
        break;
      case 'Get address from private key':
        await generateAddressFromPrivateKey(
          './data/input/private_key.txt',
          './data/output/evm_address.txt'
        );
        break;
    }
  }
}

main().catch(console.error);
