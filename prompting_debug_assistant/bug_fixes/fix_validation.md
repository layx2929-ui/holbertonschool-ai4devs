# Fix Validation Report

## Bug 1 – bug1_fixed.py

- **Input:**
```text
target = 5
```

- **Expected Output:**
```text
Yes
```

- **Actual Output:**
```text
Yes
```

- **Fix Confirmation: PASS**

The conditional statements were corrected. The program now correctly checks the target value and prints "Yes" when the target is equal to 5. The actual output matches the expected output.

---

## Bug 2 – bug2_fixed.js

- **Input:**
```text
balance = 100
withdraw = 30
accountName = "Ali"
```

- **Expected Output:**
```text
Account: Ali
Initial balance: 100
Withdrawal successful!
Withdrawal amount: 30
Remaining balance: 70
Transaction completed.
```

- **Actual Output:**
```text
Account: Ali
Initial balance: 100
Withdrawal successful!
Withdrawal amount: 30
Remaining balance: 70
Transaction completed.
```

- **Fix Confirmation: PASS**

The withdrawal condition and balance calculation were corrected. The program successfully subtracts the withdrawal amount from the initial balance. The remaining balance is correctly calculated as 70. The actual output matches the expected output.

---

## Bug 3 – bug3_fixed.py

- **Input:**
```python
users = [
    {"name": "Ali", "age": 20},
    {"name": "Leyla", "age": 22},
    {"name": "Murad", "age": 25}
]

search_name = "Ali"
```

- **Expected Output:**
```text
Searching for: Ali
User found!
Name: Ali
Age: 20
```

- **Actual Output:**
```text
Searching for: Ali
User found!
Name: Ali
Age: 20
```

- **Fix Confirmation: PASS**

The find_user function was corrected to properly iterate through the users list and compare each user's name with the search name. When a matching user is found, the function returns the correct user object. The program successfully displays the user's name and age. The actual output matches the expected output.

---

## Bug 4 – bug4_fixed.js

- **Input:**
```javascript
numbers = [10, 20, 30, 40, 50]
```

- **Expected Output:**
```text
Original array: [ 10, 20, 30, 40, 50 ]
Processed array: [ 10, 20, 30, 40, 50 ]
Original length: 5
New length: 5
Processing completed.
```

- **Actual Output:**
```text
Original array: [ 10, 20, 30, 40, 50 ]
Processed array: [ 10, 20, 30, 40, 50 ]
Original length: 5
New length: 5
Processing completed.
```

- **Fix Confirmation: PASS**

The loop condition and array processing logic were corrected. The loop now iterates through all elements of the original array and copies them into the result array using push(). Both arrays contain the same five elements, and their lengths are equal. The actual output matches the expected output.

---

## Bug 5 – bug5_fixed.c

- **Input:**
```text
price = 19.99
quantity = 3
discount = 5.00
```

- **Expected Output:**
```text
Product price: 19.99
Quantity: 3
Total price: 59.97
Discount: 5.00
Final price: 54.97
```

- **Actual Output:**
```text
Product price: 19.99
Quantity: 3
Total price: 59.97
Discount: 5.00
Final price: 54.97
```

- **Fix Confirmation: PASS**

The missing header and calculation issues were corrected. The program now correctly calculates the total price by multiplying the product price by the quantity. It then subtracts the discount from the total price to calculate the final price. The final result is 54.97, which matches the expected output.

---

## Final Validation Summary

All five bugs have been fixed and tested successfully.

- Bug 1: PASS
- Bug 2: PASS
- Bug 3: PASS
- Bug 4: PASS
- Bug 5: PASS

All documented actual outputs match their expected outputs. Each fix has been individually verified.

**Overall Validation Status: PASS**