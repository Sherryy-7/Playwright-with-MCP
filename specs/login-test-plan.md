# Login Page Test Plan

## Application

- URL: https://www.scriptedqa.com/
- Feature: Login page
- Browser: Google Chrome
- Valid credentials: `admin` / `Pass@9211`

## Scope

This plan covers five major login-page functionalities:

1. Login page rendering and displayed credentials
2. Successful login
3. Invalid credential handling
4. Empty-field handling
5. Password masking and keyboard submission

## Assumptions

- Each scenario starts from a fresh login page.
- No other session or authentication state is active.
- Credential values in this plan are used only for functional testing.

## Test Scenarios

### 1. Verify login page content

**Priority:** High

**Steps:**

1. Navigate to `https://www.scriptedqa.com/`.
2. Observe the page title and sign-in form.

**Expected results:**

- The page title is `Scripted QA`.
- The page displays `Scripted QA`, `Your QA Automation Playground`, and `Sign In`.
- Both `Username` and `Password` textboxes are visible.
- The `Sign In` button is visible and enabled.
- The demo credentials section displays `User: admin` and `Pass: Pass@9211`.

### 2. Successful login with valid credentials

**Priority:** Critical

**Steps:**

1. Navigate to `https://www.scriptedqa.com/`.
2. Enter `admin` in the `Username` field.
3. Enter `Pass@9211` in the `Password` field.
4. Click `Sign In`.

**Expected results:**

- Authentication succeeds.
- The browser navigates to `https://www.scriptedqa.com/home`.
- The home page is shown instead of the login page.
- The incorrect-credentials message is not displayed.

### 3. Invalid credential handling

**Priority:** Critical

**Steps:**

1. Navigate to `https://www.scriptedqa.com/`.
2. Enter `wrong` in the `Username` field.
3. Enter `wrong` in the `Password` field.
4. Click `Sign In`.

**Expected results:**

- The login fails.
- The URL remains `https://www.scriptedqa.com/`.
- The message `Oops! The credentials are incorrect.` is displayed.
- The user is not redirected to the home page.

**Additional negative cases:**

- Valid username with an invalid password.
- Invalid username with a valid password.
- Valid credentials with extra leading or trailing spaces.

Each case should remain on the login page and display the same incorrect-credentials message unless whitespace is intentionally supported and specified by the product.

### 4. Empty-field handling

**Priority:** High

**Steps:**

1. Navigate to `https://www.scriptedqa.com/`.
2. Leave both fields empty.
3. Click `Sign In`.

**Expected results:**

- Authentication does not succeed.
- The browser remains on the login page.
- The page provides clear feedback that credentials are missing or incorrect.
- The user is not redirected to the home page.

**Additional negative cases:**

- Enter a username only.
- Enter a password only.
- Enter whitespace in either or both fields.

### 5. Password protection and keyboard submission

**Priority:** High

**Steps:**

1. Navigate to `https://www.scriptedqa.com/`.
2. Inspect the password field.
3. Enter `Pass@9211` in the `Password` field.
4. Focus the password or username field and press Enter.

**Expected results:**

- The username field has text input behavior.
- The password field uses password masking (`type="password"`).
- The password value is not shown as plain text.
- Pressing Enter submits the form.
- Entering valid credentials through keyboard submission redirects to `/home`.
- Entering invalid credentials through keyboard submission displays `Oops! The credentials are incorrect.`

## Suggested Test Data

| Case | Username | Password | Expected Result |
|---|---|---|---|
| Valid login | `admin` | `Pass@9211` | Redirect to `/home` |
| Invalid credentials | `wrong` | `wrong` | Incorrect-credentials message |
| Invalid password | `admin` | `wrong` | Incorrect-credentials message |
| Invalid username | `wrong` | `Pass@9211` | Incorrect-credentials message |
| Empty fields | empty | empty | Remain on login page with feedback |
| Username only | `admin` | empty | Remain on login page with feedback |
| Password only | empty | `Pass@9211` | Remain on login page with feedback |
