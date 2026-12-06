#include <iostream>
#include <string>
#include <fstream>
#include "person.h"
#include "text_funktionen.h"

int main(){
    Person person;
    std::string line = "", shortText = "", longText = "";
    std::ifstream file{"personendaten.txt"};
    if(!file) std::cerr << "Input file could not be read" << std::endl;
    while(getline(file, line)){
        person = extract_person(line);
        shortText += br(
            b(person.lastName) + ", " + person.firstName) + "\n";

        longText += br(
            b(person.firstName + " " + person.lastName) + ", " + person.birthDate) + "\n"; // \n is only for readable output in the HTML source

        /*
        std::cout << "Last name: " << person.lastName << std::endl;
        std::cout << "First name: " << person.firstName << std::endl;
        std::cout << "Birth date: " << person.birthDate << std::endl;
        std::cout << std::endl;*/
        //std::cout << line << std::endl;
    }
    file.close();

    std::ifstream templateFile{"webseite.html.tmpl"};
    if(!templateFile) std::cerr << "Template file could not be read" << std::endl;
    std::ofstream outputFile{"webseite.html"}; // Creates the file if it does not exist, and clears it if it does
    if(!outputFile) std::cerr << "Output file could not be opened" << std::endl;

    while(getline(templateFile, line)){
        line = replace_char(line, '%', shortText);
        line = replace_char(line, '$', longText);
        outputFile << line << "\n";
    }
    templateFile.close();
    outputFile.close();
    return 0;
}
