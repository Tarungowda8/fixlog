# Code0 log

## 1. User model
- **Asked:** a Mongoose User schema that never returns the password hash.
- **Verified:** ran a script; the email was lowercased and passwordHash was hidden.
- **Outcome:** accepted.

## 2. Registration API
- **Asked:** register endpoint with validation, bcrypt, JWT cookie and error handling.
- **Verified:** the server started, a new user was created and a duplicate email was rejected.
- **Outcome:** working.

## 3. Catching bad generated code
- **Asked:** an async error wrapper and the auth controller.
- **Found:** the wrapper imported something that does not exist in Node, and the controller imported User incorrectly.
- **Outcome:** rejected the wrapper and replaced it with code from another AI assistant; Code0 corrected the import.