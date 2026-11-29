#ifndef PARSE_FULL_EXPRESSION_H
#define PARSE_FULL_EXPRESSION_H

#include <string>

void parse_full_expression(std::string input,
                           std::size_t &pos,
                           bool &error_found);

#endif
