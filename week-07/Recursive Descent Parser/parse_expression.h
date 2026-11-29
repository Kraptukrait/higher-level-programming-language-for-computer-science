#ifndef PARSE_EXPRESSION_H
#define PARSE_EXPRESSION_H

#include <string>

void parse_expression(std::string input,
                      std::size_t &pos,
                      bool &error_found);

#endif
