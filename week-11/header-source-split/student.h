#pragma once
#include <string>

class Student {
private:
    std::string firstName, lastName;
    int age;

public:
    Student(std::string studentFirstName = "Liam",
            std::string studentLastName = "Carter",
            int studentAge = 21)
        : firstName{studentFirstName}, lastName{studentLastName}, age{studentAge} {}

    std::string getFirstName() const { return firstName; }
    std::string getLastName() const { return lastName; }
    int getAge() const { return age; }

    void setFirstName(std::string newFirstName);
};
