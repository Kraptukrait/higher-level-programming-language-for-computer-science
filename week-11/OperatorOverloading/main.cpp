#include <iostream>
using namespace std;

class Number {
private:
    int value;

public:
    Number(int inputValue) : value{inputValue} {}

    Number operator+(Number other) {
        return Number(value + other.value);
    }

    int getValue() {
        return value;
    }
};

int main() {
    Number a{5};
    Number b{10};

    Number c = a + b; // a.operator+(b);
    cout << c.getValue() << endl;

    return 0;
}
