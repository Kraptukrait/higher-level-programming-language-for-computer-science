#include <iostream>
using namespace std;

class Date {
public:
    int day = 1, month = 1, year = 2000;

    void print_address() const
    {
        cout << "This object starts at address: " << this << endl;
    }
};

int main()
{
    Date a, b;
    a.print_address();
    b.print_address();   // a different address
    return 0;
}
