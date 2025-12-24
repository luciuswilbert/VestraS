import os
import json
import numpy as np
from openai import AzureOpenAI
from dotenv import load_dotenv

load_dotenv()

# --- Configuration ---
EMBED_ENDPOINT = os.getenv("AOAI_EMBEDDING_ENDPOINT")
EMBED_KEY = os.getenv("AOAI_KEY")
EMBED_DEPLOYMENT = os.getenv("AOAI_EMBEDDING_DEPLOYMENT")
DB_FILE = "image_index.json"

client = AzureOpenAI(
    azure_endpoint=EMBED_ENDPOINT,
    api_key=EMBED_KEY,
    api_version="2024-02-15-preview"
)

# --- Functions ---

def get_embedding(text):
    try:
        response = client.embeddings.create(
            input=text,
            model=EMBED_DEPLOYMENT
        )
        return response.data[0].embedding
    except Exception as e:
        print(f"Error embedding query: {e}")
        return None

def cosine_similarity(a, b):
    # Standard formula: (A . B) / (||A|| * ||B||)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

def search(query):
    print(f"\n🔎 Searching for: '{query}'...")
    
    # 1. Load Database
    if not os.path.exists(DB_FILE):
        print("❌ Index file not found. Run image_indexing.py first.")
        return

    with open(DB_FILE, 'r', encoding='utf-8') as f:
        db = json.load(f)

    # 2. Embed the Query
    query_vector = get_embedding(query)
    if not query_vector: return

    # 3. Compare against all images
    results = []
    for item in db:
        score = cosine_similarity(query_vector, item['embedding'])
        results.append((score, item))

    # 4. Sort results (Highest score first)
    results.sort(key=lambda x: x[0], reverse=True)

    # 5. Display Top Results
    print(f"\n🏆 Top Matches:")
    for score, item in results[:3]:  # Show top 3
        print(f"   Score: {score:.4f} | File: {item['file_name']}")
        # print(f"   Path: {item['file_path']}") # Useful for debugging

if __name__ == "__main__":
    while True:
        user_query = input("\nEnter search query (or 'q' to quit): ")
        if user_query.lower() == 'q':
            break
        search(user_query)