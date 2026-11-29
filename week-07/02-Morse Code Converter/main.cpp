#include <iostream>
#include <string>
#include <cctype>
using namespace std;

struct Morse_Data
{
    char letter;
    string morse_code;
};

const Morse_Data morse_data[] = {
    {'a', ".-"},
    {'b', "-..."},
    {'c', "-.-."},
    {'d', "-.."},
    {'e', "."},
    {'f', "..-."},
    {'g', "--."},
    {'h', "...."},
    {'i', ".."},
    {'j', ".---"},
    {'k', "-.-"},
    {'l', ".-.."},
    {'m', "--"},
    {'n', "-."},
    {'o', "---"},
    {'p', ".--."},
    {'q', "--.-"},
    {'r', ".-."},
    {'s', "..."},
    {'t', "-"},
    {'u', "..-"},
    {'v', "...-"},
    {'w', ".--"},
    {'x', "-..-"},
    {'y', "-.--"},
    {'z', "--.."},
    {'0', "-----"},
    {'1', ".----"},
    {'2', "..---"},
    {'3', "...--"},
    {'4', "....-"},
    {'5', "....."},
    {'6', "-...."},
    {'7', "--..."},
    {'8', "---.."},
    {'9', "----."},
    {' ', "///"},
    {'.', ".-.-.-"},
    {',', "--..--"},
    {':', "---..."},
    {'?', "..--.."},
    {'-', "-....-"},
    {'/', "-..-."},
    {'@', ".--.-."},
    {'=', "-...-"}
};

const int morse_data_len = 45;

int main()
{
    string input = "";

    cout << "Please enter text (spaces allowed): ? ";
    getline(cin, input);

    for (int i = 0; i < input.length(); i++)
    {
        input[i] = static_cast<char>(tolower(static_cast<unsigned char>(input[i])));

        for (int j = 0; j < morse_data_len; j++)
        {
            if (input[i] == morse_data[j].letter)
            {
                cout << morse_data[j].morse_code << '#';
                break;
            }
        }
    }

    cout << endl;

    return 0;
}
