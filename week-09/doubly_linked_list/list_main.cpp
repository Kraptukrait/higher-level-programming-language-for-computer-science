// File: list_main.cpp

#include <iostream>
#include <string>
#include "list.h"

int main()
{
    const size_t length = 10;
    TListNode *head = nullptr;

    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    for (size_t i = 0; i < length; i++) {
        append_back(head, i * i);
    }

    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    insert_into_list(head, 11, 0);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    insert_into_list(head, 22, 25);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    insert_into_list(head, 33, 81);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    insert_into_list(head, 44, 99);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    delete_from_list(head, 11);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    delete_from_list(head, 22); 
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    delete_from_list(head, 33);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;
  
    delete_from_list(head, 44);
    std::cout << list_as_string(head) << std::endl;
    std::cout << list_as_string_backwards(head) << std::endl;

    return 0;
}
