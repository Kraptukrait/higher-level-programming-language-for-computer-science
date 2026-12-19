#include "binary_search_tree.h"
#include <iostream>

void search_tree::print_node(TreeNode* node, unsigned int depth) { // unsigned: non-negative
    if (node == nullptr) {
        return;
    }
    print_node(node->right, depth + 1);

    for (unsigned int i = 0; i < depth; i++) {
        std::cout << "++";
    }

    std::cout << node->data << std::endl;
    print_node(node->left, depth + 1);
}

void search_tree::print(TreeNode* root) {
    if (root == nullptr) {
        std::cout << "Empty tree." << std::endl;
        return;
    }
    print_node(root, 0);
}

void search_tree::insert(TreeNode*& root, int value) {
    if (root == nullptr) {
        root = new TreeNode;
        root->data = value;
        root->left = nullptr;
        root->right = nullptr;
    } else if (value < root->data) {
        insert(root->left, value);
    } else if (value > root->data) {
        insert(root->right, value);
    }
}
