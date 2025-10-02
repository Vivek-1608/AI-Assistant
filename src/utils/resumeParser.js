import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf";
import mammoth from "mammoth";
import pdfWorker from "pdfjs-dist/legacy/build/pdf.worker.js";

// Set workerSrc to imported file
GlobalWorkerOptions.workerSrc = pdfWorker;

// Parse PDF file
export const parsePDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await getDocument(arrayBuffer).promise;
  let text = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((item) => item.str).join(" ") + " ";
  }

  return text;
};

// Parse DOCX file
export const parseDOCX = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
};

// Extract Name, Email, Phone using regex
export const extractFields = (text) => {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\d{10}/;

  // Split resume into lines, trim spaces, and remove empty lines
  const lines = text
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0);

  let name = "";
  for (let i = 0; i < Math.min(10, lines.length); i++) { // check first 10 lines
    const line = lines[i];

    // Skip lines that are obviously not names
    const lower = line.toLowerCase();
    if (
      !/\d/.test(line) &&                   // skip lines with numbers
      !line.includes("@") &&                // skip emails
      !line.includes("+") &&                // skip phone numbers
      !line.includes(",") &&                // skip city/state lines
      !lower.includes("edu") &&             // skip education keywords
      !lower.includes("academy") &&
      !lower.includes("college") &&
      !lower.includes("project") &&
      !lower.includes("cgpa") &&
      line.length >= 2                      // ignore too short lines
    ) {
      name = line;
      break;
    }
  }

  // Extract email and phone
  const emailMatch = text.match(emailRegex);
  const phoneMatch = text.match(phoneRegex);

  return {
    name: name,
    email: emailMatch ? emailMatch[0] : "",
    phone: phoneMatch ? phoneMatch[0] : "",
  };
};

