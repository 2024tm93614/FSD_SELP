# AI Assistance Log – Phase 2 (AI-Enhanced Development)

This version of the FSD_SELP project was improved using AI-based tools to save development time and get suggestions for better implementation.  
Tools used: **GitHub Copilot (VS Code)** and **Claude AI**.

The improvements were done feature-by-feature, and I have noted below how the AI was used in each part.

---

### Task: Create ToastProvider component

**Tool Used:** GitHub Copilot  
**Prompt/Comment Used:**  
`// TODO: create a ToastProvider component using react-toastify with top-right position and autoClose timer`

**AI Suggestion (Excerpt):**
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
    />
  );
}

-------------------------------------------------------------


### Task: Implement Role-Based Route Guards

**Tool Used:** GitHub Copilot  
**Prompt/Comment Used:**  
`// TODO: create a ProtectedRoute component that checks user role from localStorage and restricts unauthorized access`


**AI Suggestion (Excerpt):**
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const role = localStorage.getItem("role");
  if (!role) return <Navigate to="/login" replace />;
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

**Validation:**
Tested by logging in as different roles (Admin and Student). Unauthorized users were redirected to the login page, while authorized roles could access their respective dashboards.

**Reflection**
Copilot’s suggestion provided a quick foundation for role-based routing logic. I fine-tuned it to match the project’s role names and navigation structure. It helped reinforce my understanding of route protection in React applications.

-------------------------------------------------------------

### Task: Add Mock Email Notification on Request Approval (Backend & Frontend)

**Tool Used:** GitHub Copilot  
**Prompt/Comment Used:**  
`// TODO: implement mock email notification when a borrow request is approved, rejected, or returned`


**AI Suggestion (Excerpt):**
System.out.println("EMAIL MOCK: To: " + req.getStudentName() +
    " <" + req.getEmail() + "> | Subject: Request Approved | Body: Your request for " +
    req.getEquipmentId() + " has been approved.");

**Manual Refinement:**
I updated the logic to handle null email values by auto-generating a mock email (name@example.com) and added similar logs for “REJECTED” and “RETURNED” statuses.
On the frontend, a toast notification was added to confirm that an email was sent to the respective student.

**Validation**
Verified console logs displayed correct mock email output on each status change (Approve / Reject / Return).

Confirmed frontend toast message appeared as:
📧 Email sent to Priya (priya@example.com) | Status: APPROVED

-------------------------------------------------------------




