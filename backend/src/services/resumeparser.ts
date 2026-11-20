import pdfParse from "pdf-parse";

const extractResumeText = async (
  pdfBuffer: Buffer
) => {
  const data = await pdfParse(pdfBuffer);

  return data.text;
};

export default extractResumeText;