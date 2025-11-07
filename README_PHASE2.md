# Phase 2 – AI-Enhanced Version (FSD_SELP)

This branch is the improved version of my manual Phase 1 project.  
The purpose was to rebuild and polish the system using AI-assisted tools for better UX and maintainability.

---

## Tools Used
- **GitHub Copilot (VS Code)** – used for frontend enhancements and React code suggestions  
- **Claude AI** – used for backend refactoring and logic improvements  

---

## AI-Assisted Enhancements
| Feature | Area | Tool |
|----------|------|------|
| Toast notifications | Frontend | Copilot |
| Loading spinner | Frontend | Copilot |
| Table pagination | Frontend | Claude |
| Input validation & exception handler | Backend | Claude |
| Role-based route guards | Auth | Copilot |
| Email notification mock | Backend | Copilot |

---

## How AI Was Used
I used inline comments in VS Code to trigger Copilot suggestions, and I asked Claude specific questions for backend improvements.  
Every AI-generated code block was edited, tested, and integrated manually.  
The detailed usage with prompts and changes is written in [AI_USAGE.md](AI_USAGE.md).

---

## How to Run
**Backend:**  
```bash
cd backend  
./mvnw spring-boot:run
