import os
import re
import time
from azure.storage.blob import BlobServiceClient
from azure.core.exceptions import ResourceExistsError
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def get_folder_from_extension(filename):
    """
    Simple, reliable sorting based on file type.
    """
    ext = filename.split('.')[-1].lower()
    
    # 1. DOCUMENTS (Everything strictly text/readable)
    if ext in ['pdf', 'docx', 'doc', 'pptx', 'ppt', 'txt', 'vsdx', 'drawio']:
        return 'documents'
        
    # 2. IMAGES
    elif ext in ['png', 'jpg', 'jpeg', 'gif', 'webp']:
        return 'images'
        
    # 3. AUDIO
    elif ext in ['mp3', 'wav', 'm4a']:
        return 'audio'
        
    # 4. VIDEO
    elif ext in ['mp4', 'mov', 'avi', 'mkv']:
        return 'videos'
    
    # 5. OTHERS (Zips, Code, Data, etc.)
    else:
        return 'others'

def upload_to_blob(file_path, blob_name, user_id):
    # 1. RETRIEVE CONNECTION STRING
    connection_string = os.getenv('AZURE_BLOB_CONNECTION_STRING')
    if not connection_string:
        raise ValueError("Connection string not found in environment variables.")

    blob_service_client = BlobServiceClient.from_connection_string(connection_string)
    
    # 2. USE SINGLE CONTAINER FOR ALL USERS
    container_name = os.getenv("AZURE_BLOB_CONTAINER")

    # 3. CREATE CONTAINER IF NOT EXISTS
    container_client = blob_service_client.get_container_client(container_name)
    max_retries = 3
    for attempt in range(max_retries):
        try:
            container_client.get_container_properties()
            break
        except Exception:
            try:
                container_client.create_container()
                print(f"Container '{container_name}' created successfully")
                break
            except ResourceExistsError as e:
                if "ContainerBeingDeleted" in str(e) and attempt < max_retries - 1:
                    print(f"Container being deleted, waiting 30 seconds... (attempt {attempt + 1})")
                    time.sleep(30)
                elif "ContainerAlreadyExists" in str(e):
                    break
                else:
                    raise

    # 4. PREPARE UPLOAD PATH WITH USER FOLDER
    folder = get_folder_from_extension(blob_name)
    blob_path = f"{user_id}/{folder}/{blob_name}"
    
    # 5. UPLOAD FILE
    print(f"Uploading to: {container_name}/{blob_path}...")
    with open(file_path, "rb") as data:
        blob_client = blob_service_client.get_blob_client(container=container_name, blob=blob_path)
        blob_client.upload_blob(data, overwrite=True)
    
    # 6. RETURN URL
    account_name = blob_service_client.account_name
    return f"https://{account_name}.blob.core.windows.net/{container_name}/{blob_path}"

