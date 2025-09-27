// src/utils/resumeParser.js
import mammoth from 'mammoth';

/** Dynamically load pdf.js (legacy build) + worker only when needed */
async function loadPdfJs() {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf');
  const worker = (await import('pdfjs-dist/legacy/build/pdf.worker?worker&url')).default;
  pdfjsLib.GlobalWorkerOptions.workerSrc = worker;
  return pdfjsLib;
}

async function extractPdfText(file) {
  const pdfjsLib = await loadPdfJs();
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';
  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
    const page = await pdf.getPage(pageNo);
    const content = await page.getTextContent();
    const line = content.items.map((i) => i.str).join(' ');
    fullText += line + ' ';
  }
  return fullText;
}

async function extractDocxText(file) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value || '';
}

export async function parseResume(file) {
  let text = '';

  if (file.type === 'application/pdf') {
    text = await extractPdfText(file);
  } else if (
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    text = await extractDocxText(file);
  } else {
    throw new Error('Please upload a PDF or DOCX file only.');
  }

  // naive extractors (you can refine later)
  const emailMatch = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d[\s-]?)?(?:\d{3}[\s-]?){2}\d{4}|\+91[-\s]?\d{10}|\b\d{10}\b/);
  const nameMatch = text.match(/\b([A-Z][a-z]+(?:\s+[A-Z][a-z.'-]+)+)\b/);

  return {
    name: nameMatch ? nameMatch[1] : '',
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0] : '',
    fullText: text,
  };
}
