# 🔬 AI Research Lab Copilot

> Automate literature review, experiment planning, and research workflows using **Gemini 3 API**

[![Gemini 3 Hackathon](https://img.shields.io/badge/Gemini%203-Hackathon-blue)](https://gemini3.devpost.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Built for the Gemini 3 Hackathon 2025**

## 🎯 Problem Statement

Researchers spend **30-40% of their time** on repetitive tasks:
- 📚 Literature reviews and paper summarization
- 📊 Experiment planning and methodology design
- 🔍 Finding relevant research papers
- 📝 Documenting research workflows

## 💡 Solution

AI Research Lab Copilot leverages **Gemini 3 Pro's reasoning capabilities** to:
- ✅ Automate literature reviews with contextual understanding
- ✅ Generate structured experiment plans
- ✅ Provide intelligent research assistance
- ✅ Speed up the research process by 3-5x

## 🚀 Key Features

### 1. **Smart Literature Review**
- Automatically analyze research papers
- Extract key findings and methodologies
- Generate comprehensive summaries

### 2. **Experiment Planning**
- AI-powered experiment design
- Step-by-step methodology generation
- Hypothesis formulation assistance

### 3. **Research Context Management**
- Maintain context across multiple queries
- Track research progress
- Store and retrieve research insights

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS
- **Backend**: Python (Flask), Google Gemini 3 API
- **AI Model**: `gemini-3-pro-preview` / `gemini-3-flash-preview`

## 📦 Installation

### Prerequisites
- Node.js (v16+)
- Python (3.8+)
- Gemini API Key ([Get one here](https://aistudio.google.com/apikey))

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "GOOGLE_API_KEY=your_gemini_api_key_here" > .env

# Run backend server
python main.py
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 🎮 Usage

1. **Start the application**:
   - Backend runs on `http://localhost:5000`
   - Frontend runs on `http://localhost:3000`

2. **Enter your research topic** in the input field

3. **Select task type**:
   - Literature Review
   - Experiment Planning
   - General Research Query

4. **Get AI-powered insights** powered by Gemini 3!

## 🎥 Demo

[[Demo](https://youtu.be/IGJLsV_QxYM)]

## 🏗️ Project Structure

```
ai-research-copilot/
│
├── frontend/
│   ├── node_modules/              (generated after npm install)
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js          # Axios API client
│   │   ├── components/
│   │   │   ├── ChatPanel.jsx      # Refinement chat interface
│   │   │   ├── CodeViewer.jsx     # Code display with syntax highlighting
│   │   │   ├── ExperimentPlan.jsx # Display experiment cards
│   │   │   └── UploadPDF.jsx      # PDF upload component
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Project list and creation
│   │   │   └── ProjectDetail.jsx  # Project workspace with tabs
│   │   ├── App.jsx                # Main app with routing
│   │   ├── index.css              # Tailwind directives
│   │   └── main.jsx               # Entry point
│   ├── .gitignore
│   ├── index.html                 # HTML entry point
│   ├── package.json               # Dependencies
│   ├── postcss.config.js          # PostCSS config (optional)
│   ├── tailwind.config.js         # Tailwind configuration
│   └── vite.config.js             # Vite configuration
│
├── backend/
│   ├── uploads/                   (created at runtime for file storage)
│   ├── venv/                      (created after python -m venv venv)
│   ├── .env                       # Environment variables
│   ├── .env.example               # Template for environment variables
│   ├── .gitignore
│   ├── gemini_service.py          # Gemini 3 API integration
│   ├── main.py                    # FastAPI app with endpoints
│   ├── models.py                  # Pydantic models
│   ├── requirements.txt           # Python dependencies
│   └── utils.py                   # Helper functions
│
├── .gitignore                     # Root gitignore
└── README.md                      # Project documentation
```
## 🌟 Why Gemini 3?

This project specifically uses **Gemini 3** for:
- 🧠 **Advanced Reasoning**: Multi-step thinking for complex research tasks
- 🔄 **Context Handling**: 1M token context window for large documents
- ⚡ **Fast Response**: Flash model for quick iterations
- 🎯 **Accuracy**: Pro model for detailed analysis

## 🎓 Use Cases

- **PhD Students**: Accelerate literature reviews
- **Research Labs**: Streamline experiment planning
- **Academic Institutions**: Enhance research productivity
- **Industry R&D**: Speed up innovation cycles

## 🔮 Future Enhancements

- [ ] PDF upload and analysis
- [ ] Multi-paper comparison
- [ ] Research paper generation
- [ ] Citation management
- [ ] Collaborative research spaces

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 👨‍💻 Author

**Harshadev**
- GitHub: [@Harshadev-24](https://github.com/Harshadev-24)
- Built for: [Gemini 3 Hackathon](https://gemini3.devpost.com/)

## 🙏 Acknowledgments

- Google Gemini Team for the amazing API
- Devpost for hosting the hackathon
- Open source community

---

**⭐ Star this repo if you find it helpful!**

**🏆 Built for Gemini 3 Hackathon 2025**
