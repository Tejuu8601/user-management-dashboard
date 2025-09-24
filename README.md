# User Management Dashboard

## Author
Tejaswi Muddana

## Project Description
This project is a **User Management Dashboard** built with React.js.  
It allows users to **view, add, edit, and delete user details** using a mock backend API (JSONPlaceholder).  
Features include search, filter, pagination, and responsive UI design.

## Project Structure
src/
├─ components/
│ ├─ UserForm.js
│ ├─ UserList.js
├─ services/
│ └─ api.js
├─ utils/
│ └─ validation.js
├─ App.js
├─ index.js


Open http://localhost:3000 to view the app in the browser.

## Features
- Display users with ID, Name, Email, Department
- Add/Edit/Delete users
- Search, filter, and sort
- Pagination (10, 25, 50, 100) or infinite scrolling
- Responsive design

## Validations & Error Handling
- Form input validation for required fields and valid email
- API error handling with alerts

## Notes
- JSONPlaceholder simulates API responses; data won't persist permanently
- Clean, modular React components with meaningful names
- Git commits structured and descriptive

## Future Improvements
- Add backend persistence
- Implement more robust unit tests
- Improve UI/UX with better styling
