import os
import base64
import json
import uuid
import time
from datetime import datetime
from mimetypes import guess_type
from openai import AzureOpenAI
from dotenv import load_dotenv

load_dotenv()

CHAT_ENDPOINT = os.getenv("AOAI_ENDPOINT")
CHAT_KEY = os.getenv("AOAI_KEY")
CHAT_DEPLOYMENT = "gpt-4o"

EMBED_ENDPOINT = os.getenv("AOAI_EMBEDDING_ENDPOINT")
EMBED_KEY = os.getenv("AOAI_KEY")
EMBED_DEPLOYMENT = os.getenv("AOAI_EMBEDDING_DEPLOYMENT")

chat_client = AzureOpenAI(
    azure_endpoint=CHAT_ENDPOINT,
    api_key=CHAT_KEY,
    api_version="2024-02-15-preview"
)

embed_client = AzureOpenAI(
    azure_endpoint=EMBED_ENDPOINT,
    api_key=EMBED_KEY,
    api_version="2024-02-15-preview"
)

def local_image_to_data_url(image_path):
    mime_type, _ = guess_type(image_path)
    if mime_type is None: mime_type = 'application/octet-stream'
    with open(image_path, "rb") as image_file:
        base64_encoded_data = base64.b64encode(image_file.read()).decode('utf-8')
    return f"data:{mime_type};base64,{base64_encoded_data}"

def generate_image_description(image_path):
    print(f"Analyzing image: {image_path}...")
    data_url = local_image_to_data_url(image_path)
    
    try:
        response = chat_client.chat.completions.create(
            model=CHAT_DEPLOYMENT,
            messages=[
                { 
                    "role": "system", 
                    "content": "You are an indexing agent. Generate a retrieval-optimized description." 
                },
                { 
                    "role": "user", 
                    "content": [  
                        { 
                            "type": "text", 
                            "text": """
                            Analyze this image for search indexing. Structure your response exactly like this:
                            1. **Visual Description**: Physical details (colors, shapes, layout).
                            2. **Extracted Text**: Transcribe visible text/data.
                            3. **Educational Concepts**: Core subjects (e.g., "Economics", "Geometry").
                            4. **Keywords**: High-value search terms.
                            """ 
                        },
                        { "type": "image_url", "image_url": { "url": data_url } }
                    ] 
                } 
            ],
            max_tokens=600
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"Error in Image Description: {e}")
        return None

def generate_embedding(text):
    print(f"Generating vector embedding...")
    try:
        response = embed_client.embeddings.create(
            input=text,
            model=EMBED_DEPLOYMENT
        )
        return response.data[0].embedding
    except Exception as e:
        print(f"Error in Embedding: {e}")
        return None

def save_to_json(new_records, json_file="image_index.json"):
    # Load existing data if it exists
    if os.path.exists(json_file):
        try:
            with open(json_file, "r", encoding='utf-8') as f:
                data = json.load(f)
        except json.JSONDecodeError:
            data = []
    else:
        data = []

    # Add new record
    data.extend(new_records)
    
    with open(json_file, "w", encoding='utf-8') as f:
        json.dump(data, f, indent=4)
        
    print(f"Saved {len(new_records)} new records to {json_file}. Total DB size: {len(data)}")

# --- Main Execution Loop ---
if __name__ == "__main__":
    IMAGE_FOLDER = "Images"
    processed_records = []

    # Verify folder exists
    if not os.path.exists(IMAGE_FOLDER):
        print(f"Error: Folder '{IMAGE_FOLDER}' not found.")
        exit()

    # Loop through all files in the folder
    for filename in os.listdir(IMAGE_FOLDER):
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            image_path = os.path.join(IMAGE_FOLDER, filename)
            
            print(f"\n--- Processing: {filename} ---")
            
            # 1. Describe
            description = generate_image_description(image_path)
            if not description: continue

            # 2. Embed
            vector = generate_embedding(description)
            if not vector: continue

            # 3. Prepare Record
            record = {
                "id": str(uuid.uuid4()),
                "file_path": image_path,
                "file_name": filename,
                "indexed_at": datetime.now().isoformat(),
                "content": description,
                "embedding": vector
            }
            processed_records.append(record)
            
            # Sleep briefly to avoid hitting rate limits too fast
            time.sleep(1)

    # 4. Save All at Once
    if processed_records:
        save_to_json(processed_records)
        print("\nBatch Indexing Complete!")
    else:
        print("\nNo images were processed.")