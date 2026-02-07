import os
import google.generativeai as genai
import json
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

# Model configurations
model = genai.GenerativeModel('gemini-3-flash-preview')

def generate_experiment_plan(context_text: str):
    prompt = f"""
    You are an expert Research Scientist. Based on the following research context (extracted from papers),
    create a structured experiment plan.
    
    Context:
    {context_text[:30000]}  # Limiting context window for safety

    Return ONLY a valid JSON object with the following structure:
    {{
        "title": "Experiment Title",
        "hypothesis": "Scientific hypothesis...",
        "steps": [
            {{
                "name": "Step Name",
                "description": "Detailed description of action",
                "variables": ["var1", "var2"]
            }}
        ]
    }}
    """
    
    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        return json.loads(response.text)
    except Exception as e:
        print(f"Gemini Error (Plan): {e}")
        return None

def generate_python_code(plan_json: dict):
    plan_str = json.dumps(plan_json, indent=2)
    prompt = f"""
    You are a Research Engineer. Write a complete, runnable Python script to execute the following experiment plan.
    Use libraries like pandas, numpy, scipy, sklearn, or matplotlib where appropriate.
    Include comments explaining the logic.
    
    Experiment Plan:
    {plan_str}
    
    Return ONLY raw Python code (no markdown backticks).
    """
    
    try:
        response = model.generate_content(prompt)
        # Clean up if model adds markdown formatting
        code = response.text.replace("```python", "").replace("```", "")
        return code
    except Exception as e:
        print(f"Gemini Error (Code): {e}")
        return "# Error generating code"

def chat_with_context(context_text: str, history: list, new_message: str):
    # Construct chat session
    # Note: For production, use StartChat, but here we do single-turn with history injection for simplicity
    
    system_prompt = "You are a helpful Research Assistant. Use the provided context to answer questions."
    
    prompt = f"""
    {system_prompt}
    
    Context:
    {context_text[:20000]}
    
    Chat History:
    {json.dumps([h.dict() for h in history])}
    
    User Question: {new_message}
    """
    
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Gemini Error (Chat): {e}")
        return "I encountered an error processing your request."