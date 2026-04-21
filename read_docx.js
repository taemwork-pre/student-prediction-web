const AdmZip = require('adm-zip');
const xml2js = require('xml2js');

const zip = new AdmZip('模型+评估pre.docx');
const xml = zip.readAsText('word/document.xml');

xml2js.parseString(xml, (err, result) => {
  if (err) {
    console.error('Error parsing XML:', err);
    return;
  }
  
  // Extract text from the document
  function extractText(obj) {
    let text = '';
    if (typeof obj === 'string') {
      return obj;
    }
    if (Array.isArray(obj)) {
      for (const item of obj) {
        text += extractText(item);
      }
    } else if (typeof obj === 'object') {
      for (const key in obj) {
        if (key === 'w:t' || key.endsWith(':t')) {
          text += extractText(obj[key]);
        } else {
          text += extractText(obj[key]);
        }
      }
    }
    return text;
  }
  
  const text = extractText(result);
  console.log(text);
});
