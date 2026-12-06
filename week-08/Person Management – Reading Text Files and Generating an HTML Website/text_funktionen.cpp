#include "text_funktionen.h"

void split_at_first(char character, std::string input, std::string& first_part, std::string& second_part)
{
    int foundPos = -1; // No valid position yet; index 0 is a valid position, so -1 means "not found".

    std::string firstBuffer, secondBuffer;

    for(int i = 0; i < input.length(); i++){
        if(character == input[i]){
            foundPos = i;
            break;
        }
    }

    if(foundPos == -1){
        first_part = input; // Character not found: the whole input is returned as the first part
        second_part = "";
    }
    else{

        for(int j = 0; j < foundPos; j++){
            firstBuffer += input[j];
        }

        for(int x = foundPos + 1; x < input.length(); x++){
            secondBuffer += input[x];
        }

        first_part = firstBuffer;
        second_part = secondBuffer;
    }
}

std::string trim(std::string s){
    std::string buffer = "";

    int start = 0;
    int end = s.length() - 1;

    while (start < s.length() && s[start] == ' ')
    {
        start++;
    }

    while (end >= start && s[end] == ' ')
    {
        end--;
    }

    for (int i = start; i <= end; i++)
    {
        buffer += s[i];
    }

    return buffer;
}

std::string br(std::string a){
    return a + "<br/>";
}

std::string b(std::string s){
    return "<b>" + s + "</b>";
}

std::string replace_char(std::string line, char char_to_replace, std::string replacement_text)
{
    std::string buffer = "";

    for (size_t i = 0; i < line.length(); i++)
    {
        if (line[i] == char_to_replace)
        {
            buffer += replacement_text;
        }
        else
        {
            buffer += line[i];
        }
    }

    return buffer;
}
