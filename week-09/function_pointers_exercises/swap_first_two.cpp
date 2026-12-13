#include <iostream>
using namespace std;

void swap_values(int &x, int &y) {
    int temp;
    temp = x;
    x = y;
    y = temp;
}

void execute(int arr[], int length, void (*fp)(int &a, int &b)) {
    fp(arr[0], arr[1]);
}

int main() {
    int arr[] = {1, 2};

    void (*fp)(int &, int &);

    fp = &swap_values;

    execute(arr, 2, fp);
    for (int i = 0; i < 2; i++) {
        cout << arr[i] << endl;
    }

    return 0;
}
