#include <iostream>
#include "student.h"
using namespace std;

int main() {
    Student myStudent{"Elena", "Vance", 20};
    cout << "First name: " << myStudent.getFirstName()
         << "\nLast name: " << myStudent.getLastName()
         << "\nAge: " << myStudent.getAge() << endl;

    myStudent.setFirstName("Nova");
    cout << "First name: " << myStudent.getFirstName()
         << "\nLast name: " << myStudent.getLastName()
         << "\nAge: " << myStudent.getAge() << endl;

    return 0;
}
