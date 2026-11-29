#ifndef PARSE_OPERAND_H
#define PARSE_OPERAND_H

#include <string>

void parse_operand(std::string input,
                   std::size_t &pos,
                   bool &error_found);

#endif
