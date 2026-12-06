#include "person.h"
#include "text_funktionen.h"

Person extract_person(std::string input_line){
    Person p;
    std::string rest;
    split_at_first(',', input_line, p.lastName, rest);
    split_at_first(',', rest, p.firstName, p.birthDate);
    p.lastName = trim(p.lastName);
    p.firstName = trim(p.firstName);
    p.birthDate = trim(p.birthDate);
    return p;
}
