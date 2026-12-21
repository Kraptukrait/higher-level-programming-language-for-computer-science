#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string firstName, lastName;
    int age;

public:
    Student(string studentFirstName = "TEST", string studentLastName = "TEST", int studentAge = 0)
        : firstName{studentFirstName}, lastName{studentLastName}, age{studentAge} {};

    string getFirstName() { return this->firstName; }
    string getLastName() { return this->lastName; }
    int getAge() { return this->age; }

    void setFirstName(string studentInputFirstName) { this->firstName = studentInputFirstName; }
};

int main() {
    Student myStudent{"Mia", "Corner", 20};
    Student test{};

    cout << "First name: " << myStudent.getFirstName()
         << "\nLast name: " << myStudent.getLastName()
         << "\nAge: " << myStudent.getAge() << endl;

    myStudent.setFirstName("Jeff");
    cout << "First name: " << myStudent.getFirstName()
         << "\nLast name: " << myStudent.getLastName()
         << "\nAge: " << myStudent.getAge() << endl;

    cout << "******************* Assignment Operators *******************" << endl;
    test = myStudent;
    /*
    // Same as: test = myStudent;
    test.firstName = myStudent.firstName;
    test.lastName = myStudent.lastName;
    test.age = myStudent.age;
    */
    cout << "First name: " << test.getFirstName()
         << "\nLast name: " << test.getLastName()
         << "\nAge: " << test.getAge() << endl;

    return 0;
}
