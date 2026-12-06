import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Check if localStorage simulation file exists
const localStoragePath = path.join(__dirname, 'localStorage.json');
if (fs.existsSync(localStoragePath)) {
  const data = JSON.parse(fs.readFileSync(localStoragePath, 'utf8'));
  console.log('Current localStorage state:');
  console.log('رصيد_النقاط:', data['رصيد_النقاط']);
  console.log('نقاطي:', data['نقاطي']);
  console.log('معاملات_النقاط:', data['معاملات_النقاط']);
  console.log('طلباتي:', data['طلباتي']);
} else {
  console.log('localStorage.json not found');
}