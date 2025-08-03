import { promises as fs } from 'fs';
import { Wallet } from 'ethers';

export async function generateAddressFromPrivateKey(privateKeyFile: string, out: string): Promise<void> {
  try {
    const fileContent = await fs.readFile(privateKeyFile, 'utf-8');
    const privateKey = fileContent
      .split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean);

    const adrs = privateKey.map((pk: string) => {
      const wallet = new Wallet(pk);
      return wallet.address;
    });

    await fs.writeFile(out, adrs.join('\n'));
    console.log('Ethereum address have been successfully created and saved to the file:', out);
  } catch (error) {
    console.error('An error occurred:', error);
  }
}