import os
from typing import List

import openai

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
openai.api_key = OPENAI_API_KEY


def generate_recommendations(resume_text: str, job_description: str, matched_keywords: List[str]) -> str:
    prompt = (
        "You are a resume coach. Review the resume and job description, then provide improvements,"
        " identify missing skills or keywords, and offer concise recommendations.\n\n"
        f"Resume:\n{resume_text}\n\n"
        f"Job description:\n{job_description}\n\n"
        f"Matched keywords: {', '.join(matched_keywords) if matched_keywords else 'None'}\n\n"
        "Return a short list of suggestions and mention any relevant keywords the candidate should add."
    )

    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a helpful resume scoring assistant."},
            {"role": "user", "content": prompt},
        ],
        max_tokens=350,
        temperature=0.7,
    )

    return response.choices[0].message.content.strip()
