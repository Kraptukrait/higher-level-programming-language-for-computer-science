#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string firstName, lastName;
    int age;

public:
    void newStudent(string studentFirstName, string studentLastName, int studentAge) {
        this->firstName = studentFirstName;
        this->lastName = studentLastName;
        this->age = studentAge;
    }

    string getFirstName() const {
        return firstName;
    }

    string getLastName() const {
        return lastName;
    }

    int getAge() const {
        return age;
    }

    void setFirstName(string newFirstName) {
        this->firstName = newFirstName;
    }
};

int main() {
    Student myStudent1, myStudent2;

    myStudent1.newStudent("Max", "Peters", 45);
    myStudent2.newStudent("Lia", "Carrons", 23);

    cout << "First name: " << myStudent1.getFirstName()
         << "\nLast name: " << myStudent1.getLastName()
         << "\nAge: " << myStudent1.getAge() << endl;

    cout << "******************************" << endl;

    cout << "First name: " << myStudent2.getFirstName()
         << "\nLast name: " << myStudent2.getLastName()
         << "\nAge: " << myStudent2.getAge() << endl;

    myStudent2.setFirstName("Lea");

    cout << "******************************" << endl;

    cout << "First name: " << myStudent2.getFirstName()
         << "\nLast name: " << myStudent2.getLastName()
         << "\nAge: " << myStudent2.getAge() << endl;

    return 0;
}
