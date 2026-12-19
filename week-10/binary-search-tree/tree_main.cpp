// File: tree_main.cpp

#include <iostream>

#include "binary_search_tree.h"

int main() {
    int value = 99;

    search_tree::TreeNode* root = nullptr;

    search_tree::print(root);

    do {
        std::cout << "Next value (99 to quit): ? ";
        std::cin >> value;

        if (value != 99) {
            search_tree::insert(root, value);
        }

    } while (value != 99);

    search_tree::print(root);

    return 0;
}
