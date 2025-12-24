import os
from openai import AzureOpenAI
from dotenv import load_dotenv

# 1. Load environment variables from .env file
load_dotenv()

endpoint = os.getenv("AOAI_ENDPOINT")
api_key = os.getenv("AOAI_KEY")
deployment_name = "gpt-4o" # Ensure this matches your Azure Deployment Name exactly

# 2. Initialize the Azure-specific client
# We use AzureOpenAI instead of OpenAI to handle Azure's specific headers automatically
client = AzureOpenAI(
    azure_endpoint=endpoint,
    api_key=api_key,
    api_version="2024-02-15-preview" # Required for GPT-4o
)

print(f"Connecting to Azure OpenAI deployment: {deployment_name}...")

try:
    # 3. Use Chat Completions (Standard for GPT-4o)
    response = client.chat.completions.create(
        model=deployment_name,
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "What is the capital of France?"}
        ]
    )

    # 4. Print the result
    print(f"Answer: {response.choices[0].message.content}")

except Exception as e:
    print(f"\nError: {e}")