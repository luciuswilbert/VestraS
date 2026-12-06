# VestraS

VestraS is a multimodal storage and search app for students. You upload study material (images, documents, audio, video), an AI model describes each file, and you find it later by meaning ("the revenue chart from my economics notes") instead of by file name.

It is an early-stage team project. This README describes what the code does today.

| Part | Status |
| --- | --- |
| **Image indexing pipeline** (`Backend/`) | Works as a Python script: describes each image with an Azure OpenAI vision model, embeds the description, stores the file in Azure Blob Storage and the vector in Azure Cosmos DB for MongoDB. |
| **Semantic search** (`Backend/db.py`) | Works as a Python function: embeds a query and runs a vector search over one user's files. |
| **Web app** (`Frontend/vestras-app/`) | React UI prototype: landing page, login, dashboard with file management (star, trash, delete), upload with drag and drop, VestraChat and Smart Collections. It runs on mock data and is **not yet connected** to the backend. Login and Google sign-in are mocked. |
| Audio, document and video pipelines, backend HTTP API, real sign-in, hosting | Not built yet. |

## Architecture

```mermaid
flowchart LR
    subgraph FE["Frontend (React + Vite)"]
        UI["Dashboard, Upload, Search,<br/>VestraChat, Smart Collections"]
        Mock["services/api.js<br/>(mock data)"]
        UI --> Mock
    end

    subgraph BE["Backend (Python scripts)"]
        Pipe["image_flow/image_pipeline.py"]
        Up["upload.py"]
        DB["db.py"]
    end

    subgraph Azure
        Chat["Azure OpenAI<br/>vision chat deployment"]
        Emb["Azure OpenAI<br/>embedding deployment"]
        Blob[("Azure Blob Storage<br/>original files")]
        Cosmos[("Azure Cosmos DB for MongoDB vCore<br/>text + vectors")]
    end

    Pipe -- "1 upload file" --> Up --> Blob
    Pipe -- "2 describe image" --> Chat
    Pipe -- "3 embed description" --> Emb
    Pipe -- "4 save record" --> DB --> Cosmos
    DB -- "embed query" --> Emb
    UI -. "planned API" .-> BE
```

**Indexing an image**

1. `upload.py` uploads the file to Blob Storage at `<container>/<user_id>/<images|documents|audio|videos|others>/<file name>` and returns its URL.
2. The chat model returns a description built for search: visual description, extracted text, educational concepts and keywords.
3. The embedding model turns that description into a 1536-number vector.
4. `db.py` saves `{file_url, file_name, file_type, content, embedding}` in the `VectorDB` database, one collection per user, with a cosine vector index.

**Searching** embeds the query with the same embedding model and runs a `cosmosSearch` vector query, optionally filtered by file type. It returns the file URL, name, description and a similarity score.

## Services used and why

| Service | What it does in VestraS | Where in the code | Why this over the obvious alternative |
| --- | --- | --- | --- |
| **Azure OpenAI chat model with vision** (deployed through Microsoft Foundry) | Reads each image and writes a search-friendly description: what it shows, any text in it, the subject and keywords. | `generate_image_description()` in `Backend/image_flow/image_pipeline.py`; deployment name from `AOAI_CHAT_DEPLOYMENT` | Turning every file into text means one text-embedding index can search all file types. A captioning/OCR service such as Azure AI Vision returns captions, tags and raw text, but not the subject-level summary (concepts and keywords) this prompt asks for. |
| **Azure OpenAI embedding model** (same resource) | Turns descriptions and search queries into 1536-dimension vectors. | `generate_embedding()` in `image_pipeline.py`; `VectorSearchDB.vector_search()` in `Backend/db.py`; deployment from `AOAI_EMBEDDING_DEPLOYMENT` | Uses the same endpoint and key as the chat model, so the backend has one AI resource to configure. Queries and documents are embedded by the same model, which vector search needs. |
| **Azure Blob Storage** | Stores the original uploaded files, in one container, with a folder per user and file type. The record in the database keeps only the file URL. | `upload_to_blob()` and `get_folder_from_extension()` in `Backend/upload.py` | Object storage is the cheap, standard place for large binary files. Keeping files out of the database (rather than in MongoDB GridFS) keeps the vector store small and fast. |
| **Azure Cosmos DB for MongoDB (vCore)** | The vector database. Holds each file's description, metadata and vector, builds an IVF vector index (cosine similarity, 1536 dimensions) and runs the similarity search. | `VectorSearchDB` in `Backend/db.py` (`setup_vector_index()`, `vector_search()`) | The vector sits in the same document as the file's metadata, so one query returns everything and nothing has to be kept in sync with a second store, as it would with a separate vector service such as Azure AI Search or Pinecone. It speaks the MongoDB API, so the code uses plain `pymongo`. |

Not used yet: no hosting or deployment is set up in this repo, and sign-in is a mock in the frontend.

## Repository layout

```
Backend/
  image_flow/image_pipeline.py   image indexing pipeline (CLI)
  upload.py                      Azure Blob Storage upload
  db.py                          Cosmos DB for MongoDB vector store and search
  requirements.txt
  .env.example                   variable names for Backend/.env
Frontend/
  vestras-app/                   React + Vite web app (mock data)
  Implementation.md              early frontend plan
  StoryBoard.md                  user stories
```

## Run it

### Backend

You need Python 3.10 or newer and these Azure resources:

- an Azure OpenAI resource (for example in Microsoft Foundry) with a vision-capable chat deployment and an embedding deployment that outputs **1536** dimensions (the vector index is set to 1536);
- a Storage account (the container is created if it does not exist);
- an Azure Cosmos DB for MongoDB vCore cluster.

```bash
cd Backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # Windows: copy .env.example .env
# then fill in the values in .env
```

Index a folder of images for a user (`.png`, `.jpg`, `.jpeg`, `.webp`):

```bash
python image_flow/image_pipeline.py path/to/images alice
```

Each run replaces that user's existing records in the database with the newly processed ones.

Search, from the `Backend` folder:

```bash
python -c "from db import search; search('pie chart of company revenue', 'alice')"
```

Keep your own test files in a `samples/` folder; it is git-ignored.

### Frontend

You need Node.js 20.19+ or 22.12+ (required by Vite 7).

```bash
cd Frontend/vestras-app
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Any email and password logs you in; data comes from `src/data/mockFiles.json`. The frontend uses no environment variables yet.

## Team

- [luciuswilbert](https://github.com/luciuswilbert)
- [TanWaiKen](https://github.com/TanWaiKen)

## License

[MIT](LICENSE)
