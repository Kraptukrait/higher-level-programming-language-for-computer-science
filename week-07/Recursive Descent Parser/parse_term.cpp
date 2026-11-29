#include <iostream>
#include "parse_term.h"
#include "parse_operand.h"
#include "expect.h"
#include "match.h"

void parse_term(std::string input,
                std::size_t &pos,
                bool &error_found)
{
    std::cout << "Entering parse_term()" << std::endl;

    parse_operand(input, pos, error_found);

    while (!error_found &&
           (expect('>', input, pos) ||
            expect('<', input, pos)))
    {
        if (expect('>', input, pos))
        {
            std::cout << "Entering parse_term(): '>' case"
                      << std::endl;

            match('>', input, pos, error_found);

            if (!error_found)
            {
                parse_operand(input, pos, error_found);
            }

            std::cout << "Leaving parse_term(): '>' case"
                      << std::endl;
        }
        else if (expect('<', input, pos))
        {
            std::cout << "Entering parse_term(): '<' case"
                      << std::endl;

            match('<', input, pos, error_found);

            if (!error_found)
            {
                parse_operand(input, pos, error_found);
            }

            std::cout << "Leaving parse_term(): '<' case"
                      << std::endl;
        }
    }

    std::cout << "Leaving parse_term()" << std::endl;
}
