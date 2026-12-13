#include <iostream>
using namespace std;

void double_value(int &num)
{
    num = num * 2;
}

void triple_value(int &num)
{
    num = num * 3;
}

void execute(int arr[], int length, void (*fp)(int &))
{
    for (int i = 0; i < length; i++) {
        fp(arr[i]);
    }
}

int main()
{
    int arr[] = {2, 4, 6};
    char choice;

    void (*fp)(int &);

    cout << "Double (1) or triple (2)? ";
    cin >> choice;

    // Assign function pointer

    if (choice == '1') {
        fp = &double_value;
    } else {
        fp = &triple_value;
    }

    execute(arr, 3, fp);

    for (int i = 0; i < 3; i++)
    {
        cout << arr[i] << endl;
    }

    return 0;
}
