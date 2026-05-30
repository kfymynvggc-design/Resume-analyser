from typing import List

from sentence_transformers import SentenceTransformer

MODEL_NAME = "all-MiniLM-L6-v2"


def load_embedding_model() -> SentenceTransformer:
    return SentenceTransformer(MODEL_NAME)


def encode_texts(texts: List[str]) -> List[List[float]]:
    model = load_embedding_model()
    return model.encode(texts, show_progress_bar=False, convert_to_numpy=True).tolist()
