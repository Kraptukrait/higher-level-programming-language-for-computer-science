#include <iostream>
using namespace std;

class Date {
public:
    int day = 0, month = 0, year = 0; // or 0000
};

int main() {
    Date myDate;

    /*
    myDate.day = 21;
    myDate.month = 12;
    myDate.year = 2026;
    */

    // Print default values
    cout << "Today is: " << myDate.year << "-" << myDate.month << "-" << myDate.day << endl;

    // Aggregate initialization / assignment
    myDate = {21, 12, 2026};
    cout << "Today is: " << myDate.year << "-" << myDate.month << "-" << myDate.day << endl;

    // Pointer
    Date* myPointer = &myDate;
    cout << "Today is: " << myPointer->year << "-" << myPointer->month << "-" << myPointer->day << endl;

    return 0;
}
