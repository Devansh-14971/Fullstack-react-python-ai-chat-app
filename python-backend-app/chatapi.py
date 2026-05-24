import os, base64
from dotenv import load_dotenv
from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class ChatRequest(BaseModel):
    prompt: str

class ChatResponse(BaseModel):
    response: str | None

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers = ["*"]
)

load_dotenv()
openai_api_key = os.getenv("OPENAI_API_KEY")

from openai import AzureOpenAI


client = AzureOpenAI(
    azure_endpoint="https://foundrysemantic.openai.azure.com/",
    api_key=openai_api_key,
    api_version="2025-01-01-preview",
)

@app.post("/")
def ai_prompt(request: ChatRequest):
    with client:
        response = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant.",
                },
                {
                    "role": "user",
                    "content": f"{request.prompt}",
                }
            ],
            model="gpt-4.1-mini",
            max_completion_tokens=13107,
            temperature=1.0,
            top_p=1.0
        )
    gpt_response = response.choices[0].message.content
    return ChatResponse(response=gpt_response)


@app.post("/uploadfile/")
async def create_upload_file(
    prompt: str = Form(...),
    file: UploadFile = File(None)
    ):
    base64_image = None
    completion = None
    with client:
        if file:
            contents = await file.read()
            base64_image = base64.b64encode(contents).decode('utf-8')
        
            completion = client.chat.completions.create(
                messages=[
                    {
                        "role": "user",
                        "content":[
                            {"type":"text", "text":prompt},
                            {
                                "type":"image_url",
                                "image_url":{
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                }
                            }
                        ],
                    }
                ],
                model="gpt-4.1-mini",
                max_completion_tokens=13107,
                temperature=1.0,
                top_p=1.0
            )
        else:
            print("C")
            completion = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant.",
                },
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model="gpt-4.1-mini",
            max_completion_tokens=13107,
            temperature=1.0,
            top_p=1.0
            )
    if completion:
        gpt_response = completion.choices[0].message.content
        return ChatResponse(response=gpt_response)
    return {"message":"No response"}