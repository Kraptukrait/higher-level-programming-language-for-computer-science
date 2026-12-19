// File: tuple_main.cpp

#include <iostream>
#include <string>

#include "tuple.h"

int main() {
    Tuple<std::string, int> hansi = {"Hansi", 8};
    Tuple<std::string, int> willi = {"Willi", 77};

    std::cout << compare<std::string, int>(hansi, willi) << std::endl;

    Tuple<int, int> t1 = {3, 4};
    Tuple<int, int> t2 = {1, 2};

    std::cout << compare<int, int>(t1, t2) << std::endl;

    Tuple<int, int> t3 = {9, 1};
    Tuple<int, int> t4 = {3, 5};

    std::cout << compare<int, int>(t3, t4) << std::endl;

    return 0;
}
