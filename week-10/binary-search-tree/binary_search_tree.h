#pragma once

namespace search_tree {

struct TreeNode {
    int data;
    TreeNode* right;
    TreeNode* left;
};

void print_node(TreeNode* node, unsigned int depth);

void insert(TreeNode*& root, int value);
void print(TreeNode* root);

}
