#include <iostream>
#include "parse_expression.h"
#include "parse_term.h"
#include "expect.h"
#include "match.h"

void parse_expression(std::string input,
                      std::size_t &pos,
                      bool &error_found)
{
    std::cout << "Entering parse_expression()" << std::endl;

    parse_term(input, pos, error_found);

    while (!error_found &&
           (expect('U', input, pos) ||
            expect('O', input, pos)))
    {
        if (expect('U', input, pos))
        {
            std::cout << "Entering parse_expression(): 'U' case"
                      << std::endl;

            match('U', input, pos, error_found);

            if (!error_found)
            {
                parse_term(input, pos, error_found);
            }

            std::cout << "Leaving parse_expression(): 'U' case"
                      << std::endl;
        }
        else if (expect('O', input, pos))
        {
            std::cout << "Entering parse_expression(): 'O' case"
                      << std::endl;

            match('O', input, pos, error_found);

            if (!error_found)
            {
                parse_term(input, pos, error_found);
            }

            std::cout << "Leaving parse_expression(): 'O' case"
                      << std::endl;
        }
    }

    std::cout << "Leaving parse_expression()" << std::endl;
}
