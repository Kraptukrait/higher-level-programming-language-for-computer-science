#include <iostream>
#include "parse_full_expression.h"
#include "parse_expression.h"
#include "match.h"

void parse_full_expression(std::string input,
                           std::size_t &pos,
                           bool &error_found)
{
    std::cout << "Entering parse_full_expression()"
              << std::endl;

    parse_expression(input, pos, error_found);

    if (!error_found)
    {
        match('.', input, pos, error_found);
    }

    std::cout << "Leaving parse_full_expression()"
              << std::endl;
}
