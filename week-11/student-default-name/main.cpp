#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int age;

public:
    Student(string name = "Jarrold") {
        this->name = name;
    }

    string getName() const {
        return name;
    }
};

int main() {
    Student myStudent{};

    cout << myStudent.getName() << endl;

    return 0;
}
