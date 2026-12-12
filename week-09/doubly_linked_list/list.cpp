// File: list.cpp

#include <string>
#include "list.h"

std::string list_as_string(TListNode* head)
{
    std::string result = "";

    if (head == nullptr) {
        return "Empty list.";
    }
    else
    {
        result += "[ ";
        TListNode* ptr = head;
        do
        {
            result += std::to_string(ptr->data);

            if (ptr->next != nullptr) { result += " , "; }
            else { result += " "; }

            ptr = ptr->next;
        } while (ptr != nullptr);
        result += "]";
    }
    return result;
}

// Modified in task INF-09.01 ...
void append_back(TListNode*& head, const int value)
{
    TListNode *new_entry = new TListNode;
    new_entry->data = value;
    new_entry->next = nullptr;
    new_entry->prev = nullptr;

    if (head == nullptr) {
        head = new_entry;
    }
    else
    {
        TListNode *ptr = head;
        while (ptr->next != nullptr) {
            ptr = ptr->next;
        }
        ptr->next = new_entry; // Old last element points to the new one
        new_entry->prev = ptr; // New element points back to the old last element
    }
}

std::string list_as_string_backwards(TListNode* head)
{
    std::string result = "";
    if (head == nullptr) {
        return "Empty list.";
    }
    else {
        TListNode* ptr = head;

        while (ptr->next != nullptr) {
            ptr = ptr->next;
        }

        result += "[ ";

        do
        {
            result += std::to_string(ptr->data);

            if (ptr->prev != nullptr) { result += " , "; }
            else { result += " "; }

            ptr = ptr->prev;
        } while (ptr != nullptr);

        result += "]";
    }

    return result;
}

void insert_into_list(TListNode*& head, int new_value, int before_value)
{
    TListNode* ptr = head;
    while (ptr != nullptr && ptr->data != before_value) {
        ptr = ptr->next;
    }

    if (ptr == nullptr) {
        append_back(head, new_value);
        return;
    }

    TListNode *new_entry = new TListNode;
    new_entry->data = new_value;
    new_entry->next = ptr;
    new_entry->prev = ptr->prev;

    if (ptr->prev != nullptr) {
        ptr->prev->next = new_entry;
    }
    else {
        head = new_entry;
    }

    ptr->prev = new_entry;
}

void delete_from_list(TListNode*& head, int value)
{
    TListNode *ptr = head;

    // Search for the target value
    while (ptr != nullptr && ptr->data != value) {
        ptr = ptr->next;
    }

    // Value not found
    if (ptr == nullptr) {
        return;
    }

    // Link predecessor with successor
    if (ptr->prev != nullptr) {
        ptr->prev->next = ptr->next;
    }
    else {
        head = ptr->next;
    }

    // Link successor with predecessor
    if (ptr->next != nullptr) {
        ptr->next->prev = ptr->prev;
    }

    // Delete element from memory
    delete ptr;
}
