#include <iostream>
#include <string>
using namespace std;

struct Person {
    string last_name, first_name;
    int age;
    char gender;
};

void filter_persons(Person persons[100], int person_count){
    int user_choice, counter = 0;
    cout << "Your choice:" << endl <<
    "1 - Adult women" << endl <<
    "2 - Adult men" << endl <<
    "3 - Female children" << endl <<
    "4 - Male children" << endl << "? ";
    cin >> user_choice;

    if(user_choice == 1){
        for(int i = 0; i < person_count; i++){
            if(persons[i].gender == 'w' && persons[i].age >= 18){
                counter += 1;
                cout << persons[i].last_name << ", " << persons[i].first_name << ", " << persons[i].gender << ", " << persons[i].age << endl;
            }
        }
        cout << "Total: " << counter << endl;
    }else if(user_choice == 2){
        for(int i = 0; i < person_count; i++){
            if(persons[i].gender == 'm' && persons[i].age >= 18){
                counter += 1;
                cout << persons[i].last_name << ", " << persons[i].first_name << ", " << persons[i].gender << ", " << persons[i].age << endl;
            }
        }
        cout << "Total: " << counter << endl;
    }else if(user_choice == 3){
        for(int i = 0; i < person_count; i++){
            if(persons[i].gender == 'w' && persons[i].age < 18){
                counter += 1;
                cout << persons[i].last_name << ", " << persons[i].first_name << ", " << persons[i].gender << ", " << persons[i].age << endl;
            }
        }
        cout << "Total: " << counter << endl;
    }else if(user_choice == 4){
        for(int i = 0; i < person_count; i++){
            if(persons[i].gender == 'm' && persons[i].age < 18){
                counter += 1;
                cout << persons[i].last_name << ", " << persons[i].first_name << ", " << persons[i].gender << ", " << persons[i].age << endl;
            }
        }
        cout << "Total: " << counter << endl;
    }

}

int main() {
    // Person persons[100];
    Person persons[100] = {
{ "SampleWoman1", "Petra1", 18, 'w' },
{ "SampleMan1", "Klaus1", 18, 'm' },
{ "SampleGirl1", "Lisa1", 1, 'w' },
{ "SampleBoy1", "Jan1", 1, 'm' },
{ "SampleWoman2", "Petra2", 19, 'w' },
{ "SampleMan2", "Klaus2", 19, 'm' },
{ "SampleGirl2", "Lisa2", 2, 'w' },
{ "SampleBoy2", "Jan2", 2, 'm' },
{ "SampleWoman3", "Petra3", 20, 'w' },
{ "SampleMan3", "Klaus3", 20, 'm' },
{ "SampleGirl3", "Lisa3", 3, 'w' },
{ "SampleBoy3", "Jan3", 3, 'm' },
{ "SampleWoman4", "Petra4", 21, 'w' },
{ "SampleMan4", "Klaus4", 21, 'm' },
{ "SampleGirl4", "Lisa4", 4, 'w' },
{ "SampleBoy4", "Jan4", 4, 'm' },
{ "SampleWoman5", "Petra5", 22, 'w' },
{ "SampleMan5", "Klaus5", 22, 'm' },
{ "SampleGirl5", "Lisa5", 5, 'w' },
{ "SampleBoy5", "Jan5", 5, 'm' },
{ "SampleWoman6", "Petra6", 23, 'w' },
{ "SampleMan6", "Klaus6", 23, 'm' },
{ "SampleGirl6", "Lisa6", 6, 'w' },
{ "SampleBoy6", "Jan6", 6, 'm' },
{ "SampleWoman7", "Petra7", 24, 'w' },
{ "SampleMan7", "Klaus7", 24, 'm' },
{ "SampleGirl7", "Lisa7", 7, 'w' },
{ "SampleBoy7", "Jan7", 7, 'm' },
{ "SampleWoman8", "Petra8", 25, 'w' },
{ "SampleMan8", "Klaus8", 25, 'm' },
{ "SampleGirl8", "Lisa8", 8, 'w' },
{ "SampleBoy8", "Jan8", 8, 'm' }
};

    string first_name, last_name;
    int person_count = 32, age;
    char answer, gender;

    do {
        do {
            cout << "Enter another person (y/n)? ";
            cin >> answer;
        } while (answer != 'y' && answer != 'n');

        if (answer == 'n') {
            break;
        }
        cout << "Please enter the last name of person " << (person_count + 1) << ": ? ";
        cin >> last_name;

        cout << "Please enter the first name of person " << (person_count + 1) << ": ? ";
        cin >> first_name;

        cout << "Please enter the age of person " << (person_count + 1) << ": ? ";
        cin >> age;

        cout << "Please enter the gender of person " << (person_count + 1) << ": ? ";
        cin >> gender;

        persons[person_count] = {last_name, first_name, age, gender};

        person_count++;

    } while (person_count < 100);
    filter_persons(persons, person_count);

    return 0;
}
