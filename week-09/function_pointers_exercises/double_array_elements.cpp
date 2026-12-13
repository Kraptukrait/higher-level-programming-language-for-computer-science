#include <iostream>
using namespace std;

// 1. Create the double_value function
void double_value(int &num)
{
    // Double the value here
    num = num * 2;
}

// 2. execute function
void execute(int arr[], int length, void (*fp)(int &))
{
    // Apply the function pointer to each array element here
    for (int i = 0; i < length; i++) {
        fp(arr[i]);
    }
}

int main()
{
    int arr[] = {2, 4, 6};

    void (*fp)(int &);

    fp = &double_value;

    execute(arr, 3, fp);

    for (int i = 0; i < 3; i++)
    {
        cout << arr[i] << endl;
    }

    return 0;
}
