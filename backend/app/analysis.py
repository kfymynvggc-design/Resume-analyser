import re
from collections import Counter
from typing import List, Tuple

KEYWORD_PATTERN = re.compile(r"\b[a-zA-Z0-9+-]+\b")


def normalize_text(text: str) -> str:
    return text.lower().replace("/", " ").replace("-", " ")


def extract_keywords(text: str, top_n: int = 8) -> List[str]:
    tokens = KEYWORD_PATTERN.findall(normalize_text(text))
    stopwords = {
        "and", "or", "the", "a", "an", "for", "with", "to", "of",
        "in", "on", "by", "is", "as", "that", "this", "from",
    }
    filtered = [token for token in tokens if token not in stopwords and len(token) > 2]
    common = Counter(filtered).most_common(top_n)
    return [token for token, _count in common]


def score_resume_text(resume_text: str, job_description: str) -> Tuple[float, List[str]]:
    resume_words = set(extract_keywords(resume_text, top_n=100))
    job_words = set(extract_keywords(job_description, top_n=100))
    if not job_words:
        return 0.0, []

    matched = sorted(resume_words.intersection(job_words))
    overlap = len(matched) / len(job_words)
    score = min(100.0, round(overlap * 100.0 + 10.0, 1))
    return score, matched
