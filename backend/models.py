from pydantic import BaseModel
from typing import List, Optional, Any, Dict
from datetime import datetime

class ProjectBase(BaseModel):
    name: str

class ProjectCreate(ProjectBase):
    pass

class FileInfo(BaseModel):
    filename: str
    content_type: str
    upload_date: datetime

class ExperimentStep(BaseModel):
    name: str
    description: str
    variables: List[str]

class ExperimentPlan(BaseModel):
    title: str
    hypothesis: str
    steps: List[ExperimentStep]

class ChatMessage(BaseModel):
    role: str
    content: str

class Project(ProjectBase):
    id: str
    created_at: datetime
    files: List[FileInfo] = []
    # Storing extracted text context for simplicity
    context_text: str = "" 
    experiment_plan: Optional[Dict[str, Any]] = None
    generated_code: Optional[str] = None
    chat_history: List[ChatMessage] = []

class ChatRequest(BaseModel):
    project_id: str
    message: str

class ChatResponse(BaseModel):
    response: str