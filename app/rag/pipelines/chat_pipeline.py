from openai import OpenAI

from app.config import (
    GROQ_API_KEY,
    GROQ_MODEL,
)

from app.rag.retrieval.search import search_documents


client = OpenAI(
    api_key=GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1",
)


def generate_answer(
    query: str,
    history: list = None,
):
    """
    Generate an answer using previous conversation
    history and retrieved document context.
    """

    if history is None:
        history = []

    results = search_documents(query)

    context = "\n\n".join(
        item["text"]
        for item in results
    )

    if not context.strip():

        return {
            "answer":
            "I could not find any relevant information in the uploaded documents.",
            "sources": [],
        }

    conversation = ""

    for item in history:

        conversation += (
            f"User: {item['question']}\n"
            f"Assistant: {item['answer']}\n\n"
        )

    prompt = f"""
You are Enterprise RAG Assistant.

Your job is to answer ONLY using the uploaded documents.

Rules:

1. Use ONLY the supplied context.

2. Never invent facts.

3. If the answer is missing, reply:

"I could not find this information in the uploaded documents."

4. Use previous conversation whenever helpful.

5. Keep answers clear and professional.

====================================
Previous Conversation
====================================

{conversation}

====================================
Retrieved Context
====================================

{context}

====================================
Current Question
====================================

{query}

====================================
Answer
====================================
"""

    response = client.chat.completions.create(

        model=GROQ_MODEL,

        temperature=0.2,

        max_tokens=1200,

        messages=[
            {
                "role": "system",
                "content":
                "You are a helpful Enterprise RAG assistant.",
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
    )

    answer = response.choices[0].message.content.strip()

    return {

        "answer": answer,

        "sources": results,

    }