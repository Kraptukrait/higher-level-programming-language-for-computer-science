#include <iostream>
using namespace std;

class Number {
private:
    int value;

public:
    Number(int v) : value{v} {}

    friend void print(Number n);
};

void print(Number n) {
    cout << n.value << endl;
}

int main() {
    Number a{10};

    print(a); // Without friend: print(a.getValue());

    return 0;
}
