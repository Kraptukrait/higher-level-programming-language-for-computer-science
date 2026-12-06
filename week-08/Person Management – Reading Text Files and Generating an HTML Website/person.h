#pragma once
#include <string>

struct Person{std::string lastName, firstName, birthDate;};

Person extract_person(std::string input_line);
