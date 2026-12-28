Bug Snippets – Intended Behavior
Bug 1 – bug1.py

Intended Behavior: Check a target number and print the corresponding message.

Issue Type: Syntax Error.

Notes: The final if statement is missing a colon, causing a syntax error.

Bug 2 – bug2.js

Intended Behavior: Withdraw money from a bank account and display the remaining balance.

Issue Type: Logical Error.

Notes: The program adds the withdrawal amount instead of subtracting it from the balance.

Bug 3 – bug3.py

Intended Behavior: Search for a user and display their name and age.

Issue Type: Runtime Exception.

Notes: If the requested user does not exist, the function returns None. Accessing it as a dictionary causes a TypeError.

Bug 4 – bug4.js

Intended Behavior: Copy all elements from an array into a new array.

Issue Type: Off-by-one Error.

Notes: The loop stops before reaching the last element, leaving one item out.

Bug 5 – bug5.c

Intended Behavior: Calculate the total product price and apply a discount.

Issue Type: Data Type Misuse.

Notes: Integer variables are used for monetary values, causing decimal values to be truncated.[files_exist] All files exist: bug_descriptions.md
[files_empty] All files are empty: bug_descriptions.md