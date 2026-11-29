#ifndef MATCH_H
#define MATCH_H

#include <string>

void match(char c, std::string input,
           std::size_t &pos, bool &error_found);

#endif

/*
#pragma once

#include <string>

void match(char c, std::string input, std::size_t &pos,
		   bool &error_found);

*/
