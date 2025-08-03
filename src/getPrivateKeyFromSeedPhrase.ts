import { promises as fs } from 'fs';
import { Wallet } from 'ethers';

export async function generatePrivateKeyFromSeedPhrase(seedPhraseFile: string, out: string): Promise<void> {
  try {
    const fileContent = await fs.readFile(seedPhraseFile, 'utf-8');
    const seedPhrase = fileContent
      .split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean);

    const key = seedPhrase.map((phrase: string) => {
      const wallet = Wallet.fromPhrase(phrase);
      return wallet.privateKey;
    });

    await fs.writeFile(out, key.join('\n'));
    console.log('Private key have been successfully created and saved to the file:', out);
  } catch (error) {
    console.error('An error occurred:', error);
  }
}