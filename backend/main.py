from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict
from datetime import datetime
import uuid

# Local imports
from models import Project, ProjectCreate, FileInfo, ChatRequest, ChatMessage
from utils import extract_text_from_pdf
from gemini_service import generate_experiment_plan, generate_python_code, chat_with_context

app = FastAPI(title="Gemini Research Copilot")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for hackathon simplicity
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (Replace with DB for production)
projects_db: Dict[str, Project] = {}

@app.get("/")
def read_root():
    return {"status": "Research Lab API is running"}

@app.get("/projects", response_model=List[Project])
def list_projects():
    return list(projects_db.values())

@app.post("/projects", response_model=Project)
def create_project(project: ProjectCreate):
    project_id = str(uuid.uuid4())
    new_project = Project(
        id=project_id,
        name=project.name,
        created_at=datetime.now()
    )
    projects_db[project_id] = new_project
    return new_project

@app.get("/projects/{project_id}", response_model=Project)
def get_project(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    return projects_db[project_id]

@app.post("/upload")
async def upload_file(
    project_id: str = Form(...),
    file: UploadFile = File(...)
):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    content = await file.read()
    
    # Process PDF Text
    if file.content_type == "application/pdf":
        text = await extract_text_from_pdf(content)
        projects_db[project_id].context_text += f"\n--- Source: {file.filename} ---\n{text}"
    
    # Add file metadata
    file_info = FileInfo(
        filename=file.filename,
        content_type=file.content_type,
        upload_date=datetime.now()
    )
    projects_db[project_id].files.append(file_info)
    
    return {"status": "success", "filename": file.filename}

@app.post("/generate/plan/{project_id}")
def create_plan(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project = projects_db[project_id]
    if not project.context_text:
        raise HTTPException(status_code=400, detail="No context files uploaded yet")
        
    plan = generate_experiment_plan(project.context_text)
    if not plan:
        raise HTTPException(status_code=500, detail="Gemini failed to generate plan")
        
    project.experiment_plan = plan
    return plan

@app.post("/generate/code/{project_id}")
def create_code(project_id: str):
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
        
    project = projects_db[project_id]
    if not project.experiment_plan:
        raise HTTPException(status_code=400, detail="No experiment plan exists yet")
        
    code = generate_python_code(project.experiment_plan)
    project.generated_code = code
    return {"code": code}

@app.post("/chat")
def chat(request: ChatRequest):
    project_id = request.project_id
    if project_id not in projects_db:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project = projects_db[project_id]
    
    # Add user message to history
    user_msg = ChatMessage(role="user", content=request.message)
    project.chat_history.append(user_msg)
    
    # Get response
    response_text = chat_with_context(
        project.context_text, 
        project.chat_history[:-1], # Pass history excluding current msg to avoid duplication issues in logic
        request.message
    )
    
    # Add bot message to history
    bot_msg = ChatMessage(role="model", content=response_text)
    project.chat_history.append(bot_msg)
    
    return {"response": response_text}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)