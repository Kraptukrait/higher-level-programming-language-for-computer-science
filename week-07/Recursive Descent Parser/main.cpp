#include <iostream>
#include <string>

#include "parse_full_expression.h"

int main()
{
	std::size_t pos = 0;
	bool error_found = false;
	std::string input = "";

	std::cout << "Please enter the string: ? ";
	std::getline(std::cin, input);

	parse_full_expression(input, pos, error_found);

	if (error_found)
		std::cout << "Error! The string could not be"
				  << " parsed successfully!";

	if ( pos != input.length() )
		std::cout << "Error! Input characters remaining.";

	return 0;
}
