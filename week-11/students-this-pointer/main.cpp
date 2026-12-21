#include <iostream>
using namespace std;

class Students {
public:
    int studentCount = 0;

    void setCount(int count) {
        this->studentCount = count;
    }
};

int main() {
    Students myStudents;

    cout << "Number of students: " << myStudents.studentCount << endl;
    myStudents.setCount(100);
    cout << "Number of students: " << myStudents.studentCount << endl;

    return 0;
}
