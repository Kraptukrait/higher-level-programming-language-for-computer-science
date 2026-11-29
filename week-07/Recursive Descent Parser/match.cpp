#include "match.h"

#include <iostream>
#include <string>

void match(char c, std::string input, std::size_t &pos,
		   bool &error_found)
{
	std::cout << "Entering match() for character " << c
			  << std::endl;

	if ( pos >= input.length() ) {
		std::cout << "Input string too short. "
				  << "Still expecting character " << c
				  << std::endl
				  << "Leaving match()" << std::endl;
		error_found = true;
		return;
	}
	if ( input.at(pos) != c ) {
		std::cout << "Error: at position "
				  << pos << ", expected "
				  << c << " but saw " << input.at(pos)
				  << std::endl;
		std::cout << "Leaving match()" << std::endl;
		error_found = true;
		return;
	}

	pos++;

	std::cout << "Character " << c << " consumed.\n"
			  << "Leaving match() for character "
			  << c << std::endl;

	// In this case error_found keeps the value that the caller passed in.
	// There may have been an error earlier ...
}
