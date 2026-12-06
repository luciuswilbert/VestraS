import os
import base64
import uuid
import time
from datetime import datetime
from mimetypes import guess_type
from openai import AzureOpenAI
from dotenv import load_dotenv
import sys
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from db import save_to_db
from upload import upload_to_blob

load_dotenv()

CHAT_ENDPOINT = os.getenv("AOAI_ENDPOINT")
CHAT_KEY = os.getenv("AOAI_KEY")
CHAT_DEPLOYMENT = os.getenv("AOAI_CHAT_DEPLOYMENT")

EMBED_ENDPOINT = os.getenv("AOAI_ENDPOINT")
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

def process_image_pipeline(image_folder, user_id):
    """Complete image processing pipeline"""
    processed_records = []

    # Verify folder exists
    if not os.path.exists(image_folder):
        print(f"Error: Folder '{image_folder}' not found.")
        return []

    # Loop through all files in the folder
    for filename in os.listdir(image_folder):
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            image_path = os.path.join(image_folder, filename)
            
            print(f"\n--- Processing: {filename} ---")
            
            # 1. Upload to Azure Blob Storage
            file_url = upload_to_blob(image_path, filename, user_id)
            print(f"Uploaded to: {file_url}")
            
            # 2. Describe
            description = generate_image_description(image_path)
            if not description: continue

            # 3. Embed
            vector = generate_embedding(description)
            if not vector: continue

            # 4. Prepare Record
            record = {
                "file_url": file_url,
                "file_name": filename,
                "file_type": "image",
                "content": description,
                "embedding": vector
            }
            processed_records.append(record)
            
            # Sleep briefly to avoid hitting rate limits
            time.sleep(1)

    # 5. Save to MongoDB
    if processed_records:
        save_to_db(processed_records, user_id)
        print(f"Pipeline Complete! Processed {len(processed_records)} images.")
    else:
        print("\nNo images were processed.")
    
    return processed_records

if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Index a folder of images into VestraS")
    parser.add_argument("folder", help="Folder that contains .png/.jpg/.jpeg/.webp images")
    parser.add_argument("user_id", help="User id: blob folder prefix and MongoDB collection name")
    args = parser.parse_args()
    process_image_pipeline(args.folder, args.user_id)
