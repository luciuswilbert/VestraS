# VestraS backend

Python scripts that index images and search them by meaning. See the [main README](../README.md) for the architecture, the Azure services used and why, and full setup steps.

| File | Purpose |
| --- | --- |
| `image_flow/image_pipeline.py` | For each image in a folder: upload to Blob Storage, describe it with an Azure OpenAI vision model, embed the description, save the records. Run `python image_flow/image_pipeline.py <folder> <user_id>`. |
| `upload.py` | Uploads a file to Azure Blob Storage under `<user_id>/<file type folder>/` and returns its URL. |
| `db.py` | `VectorSearchDB`: Azure Cosmos DB for MongoDB (vCore) collection per user, vector index, `vector_search()`. Also `save_to_db()` and `search()` helpers. |
| `.env.example` | Names of the environment variables; copy it to `.env` and fill in values. |

Quick start:

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # then fill in the values
python image_flow/image_pipeline.py path/to/images alice
python -c "from db import search; search('pie chart of company revenue', 'alice')"
```
