# Bug Reports – Debugging Documentation

## Bug Report – bug1_fixed.py

- **File Name:** `bug1_fixed.py`

- **Bug Summary:** The conditional statements did not correctly handle the target value, causing incorrect or unexpected output.

- **Root Cause:** The conditions and comparison logic were incorrectly implemented. This caused the program to fail to identify the correct target value.

- **Resolution:**
  - **AI Suggestion:** Identified the incorrect conditional logic and suggested correcting the if-elif-else structure.
  - **Manual Edits:** Updated the conditions to compare the target against the correct values (1, 2, 3, 4, and 5). Ensured that the else statement handles invalid inputs.

- **Lessons Learned:** Conditional statements must be organized carefully. Testing different input values, including valid and invalid cases, helps identify logical errors.

---

## Bug Report – bug2_fixed.js

- **File Name:** `bug2_fixed.js`

- **Bug Summary:** The bank withdrawal program did not correctly process the withdrawal transaction and update the account balance.

- **Root Cause:** The withdrawal condition and balance calculation were incorrectly implemented, which could lead to an incorrect remaining balance or transaction result.

- **Resolution:**
  - **AI Suggestion:** Identified the incorrect withdrawal logic and suggested using a proper balance comparison and subtraction operation.
  - **Manual Edits:** Corrected the condition to check whether the withdrawal amount is less than the available balance. Updated the balance using `balance -= withdraw`. Added appropriate success and insufficient-funds messages.

- **Lessons Learned:** Financial calculations require correct conditional checks. The balance should only be updated when sufficient funds are available. It is also important to test both successful and unsuccessful transactions.

---

## Bug Report – bug3_fixed.py

- **File Name:** `bug3_fixed.py`

- **Bug Summary:** The user search function did not correctly find and return a user from the users list.

- **Root Cause:** The function contained errors in the iteration and comparison logic, preventing it from correctly identifying the requested user.

- **Resolution:**
  - **AI Suggestion:** Identified the problems in the search function and suggested iterating through the list and comparing each user's name with the requested username.
  - **Manual Edits:** Corrected the `find_user()` function using a for loop. Added a comparison with `user["name"]`, returned the matching user object, and returned `None` when no matching user exists.

- **Lessons Learned:** Functions should handle both successful and unsuccessful searches. Returning `None` when an item is not found prevents unexpected behavior and makes functions more reliable.

---

## Bug Report – bug4_fixed.js

- **File Name:** `bug4_fixed.js`

- **Bug Summary:** The array processing program did not correctly copy all elements from the original array into the result array.

- **Root Cause:** The loop condition and array processing logic were incorrectly implemented, which could cause elements to be skipped or the loop to behave unexpectedly.

- **Resolution:**
  - **AI Suggestion:** Identified the loop and array processing issues and suggested correcting the iteration condition and using the `push()` method.
  - **Manual Edits:** Corrected the for loop to iterate while `i < numbers.length`. Used `result.push(numbers[i])` to copy each element into the new array. Added length comparisons to verify the result.

- **Lessons Learned:** Loop conditions are important when working with arrays. Always check array boundaries and compare the original and processed arrays to verify that no elements are missing.

---

## Bug Report – bug5_fixed.c

- **File Name:** `bug5_fixed.c`

- **Bug Summary:** The product price calculation program contained compilation and calculation issues that prevented it from correctly displaying the final price.

- **Root Cause:** The standard input/output header was missing or incorrectly included, and the calculation and output formatting needed correction.

- **Resolution:**
  - **AI Suggestion:** Identified the missing header and potential calculation issues. Suggested using the correct data types and arithmetic operations.
  - **Manual Edits:** Included the standard I/O header (`stdio.h`). Used `double` for price and discount values, calculated the total price using `price * quantity`, and calculated the final price by subtracting the discount. Corrected the `printf()` formatting specifiers.

- **Lessons Learned:** C programs require the correct header files and data types. Using `double` is useful for decimal calculations, and format specifiers such as `%.2f` help display monetary values consistently.

---

# Overall Conclusion

All five debugging tasks helped demonstrate the importance of identifying root causes rather than simply changing code until it works.

The debugging process involved analyzing error sources, using AI suggestions, manually reviewing and correcting code, and testing the final implementations.

The main lessons learned include:

- Understanding the root cause of a bug before applying a fix.
- Using conditional statements and loops correctly.
- Writing reliable functions that handle different cases.
- Checking array boundaries and data integrity.
- Understanding data types, calculations, and output formatting in C.
- Combining AI-assisted debugging with manual code review and testing.