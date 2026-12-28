users = [
    {"name": "Ali", "age": 20},
    {"name": "Leyla", "age": 22},
    {"name": "Murad", "age": 25}
]

def find_user(username):
    for user in users:
        if user["name"] == username:
            return user
    return None

search_name = "Aysel"

result = find_user(search_name)

print("Searching for:", search_name)
print("User found!")
print("Name:", result["name"])
print("Age:", result["age"])