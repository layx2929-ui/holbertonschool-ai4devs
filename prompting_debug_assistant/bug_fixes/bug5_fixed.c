#include <stdio.h>

int main() {
    double price = 19.99;
    int quantity = 3;
    double discount = 5.00;

    double total = price * quantity;
    double finalPrice = total - discount;

    printf("Product price: %.2f\n", price);
    printf("Quantity: %d\n", quantity);
    printf("Total price: %.2f\n", total);
    printf("Discount: %.2f\n", discount);
    printf("Final price: %.2f\n", finalPrice);

    return 0;
}