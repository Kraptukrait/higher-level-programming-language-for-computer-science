#pragma once
#include <string>

void split_at_first(char character, std::string text, std::string &first_part, std::string &rest);

std::string trim(std::string s);

std::string br(std::string a);
std::string b(std::string s);

std::string replace_char(std::string line, char char_to_replace, std::string replacement_text);
