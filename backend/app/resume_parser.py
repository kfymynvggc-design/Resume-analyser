import tempfile
import fitz
from docx import Document


def extract_text_from_pdf_bytes(pdf_bytes: bytes) -> str:
    document = fitz.open(stream=pdf_bytes, filetype="pdf")
    text_parts = [page.get_text("text") for page in document]
    return "\n".join(text_parts).strip()


def extract_text_from_docx_bytes(docx_bytes: bytes) -> str:
    with tempfile.NamedTemporaryFile(suffix=".docx", delete=False) as temp_file:
        temp_file.write(docx_bytes)
        temp_path = temp_file.name

    document = Document(temp_path)
    paragraphs = [paragraph.text for paragraph in document.paragraphs]
    return "\n".join(paragraphs).strip()


def extract_text_from_file_bytes(file_bytes: bytes, filename: str) -> str:
    lower_name = filename.lower()
    if lower_name.endswith(".pdf"):
        return extract_text_from_pdf_bytes(file_bytes)
    if lower_name.endswith(".docx"):
        return extract_text_from_docx_bytes(file_bytes)
    raise ValueError("Unsupported file type: only PDF and DOCX are supported.")
