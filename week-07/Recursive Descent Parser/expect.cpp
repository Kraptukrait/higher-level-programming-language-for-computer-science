#include "expect.h"

#include <iostream>
#include <string>

bool expect(char c, std::string input, std::size_t pos)
{
	std::cout << "Testing for character " << c << std::endl;

	if ( pos >= input.length() )
	{
		std::cout << "But already at the end of the "
				  << "input string.\n";
		return false;
	}
	if ( input.at(pos) == c )
	{
		std::cout << "Character " << c << " found.\n";
		return true;
	}
	else
	{
		std::cout << "Test for " << c << " failed. "
				  << "Saw " << input.at(pos) << " instead.\n";
		return false;
	}
}
