const AdmZip = require('adm-zip');
const fs = require('fs');

const zip = new AdmZip('模型+评估pre.docx');
const xml = zip.readAsText('word/document.xml', 'utf8');

// Simple regex to extract text between w:t tags
const regex = /<w:t[^>]*>([^<]*)<\/w:t>/g;
let match;
let text = '';

while ((match = regex.exec(xml)) !== null) {
  text += match[1];
}

// Write to file
fs.writeFileSync('docx_content.txt', text, 'utf8');
console.log('Content saved to docx_content.txt');
