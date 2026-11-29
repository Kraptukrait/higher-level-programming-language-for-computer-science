#include <iostream>
#include "parse_operand.h"
#include "parse_number.h"
#include "parse_expression.h"
#include "expect.h"
#include "match.h"

void parse_operand(std::string input,
                   std::size_t &pos,
                   bool &error_found)
{
    std::cout << "Entering parse_operand()" << std::endl;

    if (expect('(', input, pos))
    {
        std::cout << "Entering parse_operand(): '(' case"
                  << std::endl;

        match('(', input, pos, error_found);

        if (!error_found)
        {
            parse_expression(input, pos, error_found);
        }

        if (!error_found)
        {
            match(')', input, pos, error_found);
        }

        std::cout << "Leaving parse_operand(): '(' case"
                  << std::endl;
    }
    else
    {
        parse_number(input, pos, error_found);
    }

    std::cout << "Leaving parse_operand()" << std::endl;
}
