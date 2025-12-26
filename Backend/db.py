import os
import pymongo
from urllib.parse import quote_plus
from openai import AzureOpenAI
from dotenv import load_dotenv

load_dotenv()

class VectorSearchDB:
    def __init__(self, user_id="default"):
        self.user_id = user_id.lower()
        self.client = self._get_client()
        self.db = self.client["VectorDB"]
        self.collection = self.db[self.user_id]
        self.embed_client = AzureOpenAI(
            azure_endpoint=os.getenv("AOAI_ENDPOINT"),
            api_key=os.getenv("AOAI_KEY"),
            api_version="2024-02-15-preview"
        )
        self._ensure_database_exists()

        def _get_client(self):
            username = os.getenv("MONGODB_USERNAME")
            password = os.getenv("MONGODB_PASSWORD")
            host = os.getenv("MONGODB_HOST")

            encoded_password = quote_plus(password)
            uri = f"mongodb+srv://{username}:{encoded_password}@{host}/?tls=true&authMechanism=SCRAM-SHA-256&retrywrites=false&maxIdleTimeMS=120000"

            return pymongo.MongoClient(uri)


        def _ensure_database_exists(self):
            """Ensure database and collection exist, create vector index if needed"""
            try:
                # Test connection and create collection if it doesn't exist
                self.collection.create_index("file_name")
                print(f"Database 'VectorDB' and collection '{self.user_id}' ready")

                # Setup vector index
                self.setup_vector_index()
            except Exception as e:
                print(f"Database setup: {e}")

    def setup_vector_index(self):
        """Create vector index for Cosmos DB"""
        try:
            self.db.command({
                "createIndexes": self.user_id,
                "indexes": [{
                    "name": "vector_index",
                    "key": {"embedding": "cosmosSearch"},
                    "cosmosSearchOptions": {
                        "kind": "vector-ivf",
                        "numLists": 1,
                        "similarity": "COS",
                        "dimensions": 1536
                    }
                }]
            })
            print(f"Vector index created for collection '{self.user_id}'")
        except Exception as e:
            print(f"Vector index exists or error: {e}")

    def insert_data(self, data):
        """Insert data into collection"""
        if isinstance(data, list):
            self.collection.delete_many({})
            result = self.collection.insert_many(data)
            print(f"Inserted {len(result.inserted_ids)} documents")
        else:
            result = self.collection.insert_one(data)
            print(f"Inserted document with id: {result.inserted_id}")
        
    def vector_search(self, query_text: str, content_type: str = None, k: int = 5):
        """Perform vector search using Cosmos DB"""
        response = self.embed_client.embeddings.create(
            input=query_text,
            model=os.getenv("AOAI_EMBEDDING_DEPLOYMENT")
        )
        query_vector = response.data[0].embedding
        
        pipeline = [{
            "$search": {
                "cosmosSearch": {
                    "vector": query_vector,
                    "path": "embedding",
                    "k": k
                }
            }
        }]
        
        if content_type:
            pipeline.append({"$match": {"file_type": content_type}})
        
        pipeline.append({
            "$project": {
                "_id": 0,
                "file_url": 1,
                "file_name": 1,
                "file_type": 1,
                "content": 1,
                "score": {"$meta": "searchScore"}
            }
        })
        
        return list(self.collection.aggregate(pipeline))




""" -------------TEST CASE--------------- """
def save_to_db(new_records, user_id):
    """Save records to MongoDB"""
    db = VectorSearchDB(user_id)
    
    if new_records:
        db.insert_data(new_records)
        print(f"Saved records to database for user: {user_id}")
    else:
        print("No records to save")


def search(query: str, user_id: str, content_type: str = None, top_k: int = 5):
    """Search content using MongoDB Atlas Vector Search"""
    print(f"\nSearching for: '{query}'...")
    
    db = VectorSearchDB(user_id)
    results = db.vector_search(query, content_type, top_k)
    
    if not results:
        print("No results found.")
        return []

    print(f"\nTop {len(results)} Matches:")

    for i, result in enumerate(results):
        print(f"{i}. Score: {result['score']:.4f}")
        print(f"   File: {result['file_name']}")
        print(f"      URL: {result['file_url']}")
        print(f"   Content: {result['content'][:100]}...")
    
    return results