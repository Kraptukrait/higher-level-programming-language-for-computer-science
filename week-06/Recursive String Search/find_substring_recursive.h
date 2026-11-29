#ifndef FIND_SUBSTRING_RECURSIVE_H
#define FIND_SUBSTRING_RECURSIVE_H

#include <string>

int find_substring_recursive(
    std::string text,
    std::string pattern,
    size_t start_pos = 0,
    size_t text_index = 0,
    size_t pattern_index = 0
);

#endif
