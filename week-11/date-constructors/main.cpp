#include <iostream>
using namespace std;

class Date {
private:
    int day = 1, month = 1, year = 1900;
public:
    Date() {}
    Date(int d, int m, int y) : day{d}, month{m}, year{y} {}
    int get_day() const { return day; }
};

int main() {
    Date my_date;                  // Default constructor
    Date my_date2(31, 12, 1999);   // Second constructor, parentheses
    Date my_date3{31, 12, 2001};   // Second constructor, braces (better)
    Date my_date4 = {31, 12, 2001};

    return 0;
}
