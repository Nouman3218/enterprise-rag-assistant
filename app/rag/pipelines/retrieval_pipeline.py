from openai import OpenAI

from app.rag.retrieval.search import search_documents


client = OpenAI(
    api_key="YOUR_OPENAI_API_KEY"
)


def generate_answer(query):

    results = search_documents(query)

    context = "\n\n".join(
        [result["text"] for result in results]
    )

    prompt = f"""
Answer the question using only the provided context.

Context:
{context}

Question:
{query}
"""

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content