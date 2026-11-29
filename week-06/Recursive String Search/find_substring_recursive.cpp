// File: find_substring_recursive.cpp

#include <string>
#include "aufruf_visualisieren.h"
#include "find_substring_recursive.h"

int find_substring_recursive(
    std::string text,
    std::string pattern,
    size_t start_pos,
    size_t text_index,
    size_t pattern_index)
{
    if (pattern_index == pattern.length())
    {
        return start_pos;
    }
    if (start_pos + pattern.length() > text.length())
    {
        return -1;
    }
    if (text[text_index] == pattern[pattern_index])
    {
        return find_substring_recursive(
            text, pattern,
            start_pos,
            text_index + 1,
            pattern_index + 1);
    }
    return find_substring_recursive(
        text, pattern,
        start_pos + 1,
        start_pos + 1,
        0);
}
