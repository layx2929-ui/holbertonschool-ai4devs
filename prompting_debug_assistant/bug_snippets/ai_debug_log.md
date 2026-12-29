
# AI Debug Log

## Bug 1 – bug1.py

**AI Diagnosis:** The code does not produce a syntax or runtime error. However, it uses multiple independent `if` statements instead of an `if-elif-else` structure. Each condition is checked separately, which may lead to unnecessary condition checks and multiple outputs if conditions overlap.

**Suggested Fix:** Replace the independent `if` statements with an `if-elif-else` structure. Add an `else` block to handle values that do not match any of the specified conditions.

**Alternative Fixes Tested:** None.

**Result:** The corrected code was tested successfully. When `target = 5`, it prints "Yes". When `target = 3`, it prints "Not again".


## Bug 2 – bug2.js

**AI Diagnosis:** The code contains a logical error in the withdrawal operation. Instead of subtracting the withdrawal amount from the account balance, it adds the amount using `balance += withdraw`. Also, the condition uses `<` instead of `<=`, which prevents withdrawing the exact available balance.

**Suggested Fix:** Replace `balance += withdraw` with `balance -= withdraw` to subtract the withdrawal amount. Change `withdraw < balance` to `withdraw <= balance` to allow withdrawing the entire available balance.

**Alternative Fixes Tested:** None.

**Result:** The corrected code was tested successfully. With an initial balance of 100 and a withdrawal amount of 30, the remaining balance is correctly calculated as 70. The withdrawal operation also allows withdrawing the exact available balance.


## Bug 3 – bug3.py

**AI Diagnosis:** The function `find_user()` returns `None` when the requested username is not found in the users list. Since "Aysel" does not exist in the list, the result variable contains `None`. The code then tries to access `result["name"]` and `result["age"]`, which causes a TypeError because None is not subscriptable.

**Suggested Fix:** Check whether `result` is not None before accessing its dictionary keys. If a user is found, print their information. Otherwise, display a "User not found!" message.

**Alternative Fixes Tested:** Using the dictionary `get()` method was considered as an alternative, but it requires checking that `result` is not None first.

**Result:** The corrected code was tested successfully. When searching for "Aysel", the program displays "User not found!" without raising an error. Searching for an existing user also displays their name and age correctly.


## Bug 4 – bug4.js

**AI Diagnosis:** The for loop uses `i < numbers.length - 1` as its condition. This causes the loop to stop before processing the last element of the array. As a result, the last element (50) is missing from the processed array.

**Suggested Fix:** Change the loop condition from `i < numbers.length - 1` to `i < numbers.length` so that every element, including the last one, is copied into the result array.

**Alternative Fixes Tested:** Using the JavaScript `slice()` method (`numbers.slice()`) as an alternative way to copy all elements into a new array.

**Result:** The corrected loop was tested successfully. The processed array now contains all five elements, and both the original and new array lengths are 5. The `slice()` alternative also works correctly.


## Bug 5 – bug5.c

**AI Diagnosis:** The code uses the `int` data type for monetary values, even though the product price is a decimal number (19.99). Integer variables cannot store fractional values, so the decimal part is truncated. This causes incorrect calculations. The `printf()` statements also use `%d`, which is intended for integers rather than floating-point values.

**Suggested Fix:** Change the `price`, `discount`, `total`, and `finalPrice` variables from `int` to `double`. Update the corresponding `printf()` format specifiers from `%d` to `%.2f` to display monetary values with two decimal places. Keep `quantity` as an `int`.

**Alternative Fixes Tested:** None.

**Result:** The corrected program was tested successfully. It correctly calculates the total price as 59.97 and the final price after a 5.00 discount as 54.97.

