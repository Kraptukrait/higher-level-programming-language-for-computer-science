// File: find_substring_recursive_main.cpp

#define CATCH_CONFIG_RUNNER
#include "gip_mini_catch.h"

#include <iostream>
using namespace std;

#include "find_substring_recursive.h"

int main()
{
    Catch::Session().run();

    string text, pattern;

    cout << "Please enter the text: ? ";
    getline(cin, text);

    cout << "Please enter the substring to search for: ? ";
    getline(cin, pattern);

    int result = find_substring_recursive(text, pattern);

    if (result == -1)
    {
        cout << "The string '" << pattern << "' is NOT contained in the text '" << text << "'." << endl;
    }
    else
    {
        cout << "The string '" << pattern << "' is contained in the text '" << text << "'." << endl;
        cout << "It starts at character " << result << " (counting from 0)." << endl;
    }

    return 0;
}
