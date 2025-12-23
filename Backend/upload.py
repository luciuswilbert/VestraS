import os
from azure.storage.blob import BlobServiceClient
from dotenv import load_dotenv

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
    elif ext in ['png', 'jpg', 'jpeg', 'gif']:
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

def upload_file_to_azure(local_file_path, user_id):
    try:
        # 1. Setup
        connect_str = os.getenv('AZURE_CONNECTION_STRING')
        blob_service_client = BlobServiceClient.from_connection_string(connect_str)
        filename = os.path.basename(local_file_path)
        
        # 2. Determine the smart path (e.g., "audio/meeting.mp3")
        folder = get_folder_from_extension(filename)
        blob_name = f"{user_id}/{folder}/{filename}"  

        # 3. Upload
        blob_client = blob_service_client.get_blob_client(container="raw-uploads", blob=blob_name)
        
        print(f"Uploading {filename} to folder '{folder}'...")
        with open(local_file_path, "rb") as data:
            blob_client.upload_blob(data, overwrite=True)
            
        print(f"Success! Saved at: raw-uploads/{blob_name}")
        return blob_client.url

    except Exception as e:
        print(f"Error: {e}")
        return None

# Test with your specific Flowchart file name from earlier
if __name__ == "__main__":
    user_id = "lucius"
    upload_file_to_azure("Audio\To castle.m4a", user_id)