# Student Registration Form

## Application Overview

Test plan for the DemoQA Student Registration Form at automation-practice-form. Covers two successful submissions using the authorized test identity and one negative path that must not submit successfully.

## Test Scenarios

### 1. Student Registration Form

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful submit minimum required plus identity data

**File:** `tests/student-registration-form/successful-submit-core-fields.spec.ts`

**Steps:**
  1. Enter First Name Leen into the First Name field.
    - expect: The First Name field displays Leen.
  2. Enter Last Name Odeh into the Last Name field.
    - expect: The Last Name field displays Odeh.
  3. Enter Email testtotest16799@gmail.com into the Email field.
    - expect: The Email field displays the entered address.
  4. Select Gender Female.
    - expect: Female is selected.
  5. Enter Mobile Number 912345689 exactly ten digits.
    - expect: Mobile field accepts ten digits.
  6. Open Date of Birth picker and choose 16 July 1999.
    - expect: Date of Birth shows 16 July 1999 (or site-specific equivalent formatting including that date).
  7. In Subjects type a partial subject until suggestions appear e.g. Maths and choose one.
    - expect: Selected subject chip appears.
  8. Open State and City select one State then one City.
    - expect: Both State and City are selected.
  9. Click Submit.
    - expect: A modal appears summarizing submission.
    - expect: Submitted values include Leen Odeh Female 912345689 Email testtotest16799@gmail.com and Date of Birth matching 1999-07-16.

#### 1.2. Successful submit with optional fields

**File:** `tests/student-registration-form/successful-submit-with-optional-fields.spec.ts`

**Steps:**
  1. From a blank form fill First Name Last Name Email Gender Mobile Date of Birth using Leen Odeh testtotest16799@gmail.com Female 912345689 16 July 1999.
    - expect: Identity fields reflect the authorized values.
  2. Add Subjects plus State and City as in minimal success.
    - expect: Subject chips and City State selections visible.
  3. Select one Hobbies checkbox and enter Current Address.
    - expect: Checkbox checked textarea has text.
  4. Click Submit.
    - expect: Success modal displays identity matches modal optional fields appear if UI lists them.

#### 1.3. Unsuccessful submit missing mandatory inputs

**File:** `tests/student-registration-form/unsuccessful-submit-validation.spec.ts`

**Steps:**
  1. Clear fields so mandatory inputs are unfilled.
    - expect: Form shows unfilled mandatory fields.
  2. Click Submit without completing required sections.
    - expect: No success thank-you modal.
    - expect: Stay on page with validation or focus on invalid field.
