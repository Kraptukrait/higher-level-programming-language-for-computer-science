// File: list.h

#pragma once

#include <string>

struct TListNode
{
    int data;
    TListNode *next;
    TListNode *prev;
};

std::string list_as_string(TListNode* head);

void append_back(TListNode*& head, const int value);

std::string list_as_string_backwards(TListNode* head);

void insert_into_list(TListNode*& head, int new_value, int before_value);

void delete_from_list(TListNode*& head, int value);
