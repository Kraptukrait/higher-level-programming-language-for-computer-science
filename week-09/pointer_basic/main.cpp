#include <iostream>

int main() {
    int age = 20;
    int *agePointer = &age; // agePointer stores the address of age

    std::cout << "Address of age:           " << agePointer << std::endl;
    std::cout << "Value via pointer:        " << *agePointer << std::endl;

    *agePointer = 300; // Changing the value through the pointer also changes age

    std::cout << "Value via pointer (after change): " << *agePointer << std::endl;
    std::cout << "Value of age:             " << age << std::endl;

    return 0;
}
