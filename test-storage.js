import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
import { readFile } from 'fs/promises';

async function run() {
  const configRaw = await readFile('./firebase-applet-config.json', 'utf8');
  const config = JSON.parse(configRaw);
  
  const app = initializeApp(config);
  const storage = getStorage(app);
  const testRef = ref(storage, 'test/test.txt');
  
  try {
    console.log("Testing storage...");
    await uploadString(testRef, 'test data');
    const url = await getDownloadURL(testRef);
    console.log("Storage successful! URL:", url);
  } catch (error) {
    console.error("Storage failed:", error);
  }
}
run();
