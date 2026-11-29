#include <iostream>
using namespace std;

const char empty_pixel = '.';
const char filled_pixel = '#';
const int canvas_size = 40;

void init_canvas(char canvas[][canvas_size])
{
    for (int x = 0; x < canvas_size; x++)
        for (int y = 0; y < canvas_size; y++)
            canvas[x][y] = empty_pixel;
}

void print_canvas(char canvas[][canvas_size])
{
    for (int y = 0; y < canvas_size; y++) {
        for (int x = 0; x < canvas_size; x++) {
            cout << canvas[x][y];
        }
        cout << endl;
    }
    cout << endl;
}

void draw_line(int x1, int y1, int x2, int y2, char canvas[][canvas_size])
{
    // Distance between the two points in x and y direction
    int dx = x2 - x1;
    int dy = y2 - y1;

    // Neighboring: distance in x and y is at most 1
    // (directly next to each other, above each other, or diagonal).
    // The case of identical points (dx = dy = 0) is also covered.
    if (dx >= -1 && dx <= 1 && dy >= -1 && dy <= 1) {
        canvas[x1][y1] = filled_pixel;
        canvas[x2][y2] = filled_pixel;
    }
    else {
        // Integer midpoint
        int x_mid = (x1 + x2) / 2;
        int y_mid = (y1 + y2) / 2;

        // Recursive calls
        draw_line(x1, y1, x_mid, y_mid, canvas);
        draw_line(x_mid, y_mid, x2, y2, canvas);
    }
}

int main()
{
    char canvas[canvas_size][canvas_size];
    init_canvas(canvas);

    int x1 = 0, y1 = 0, x2 = 0, y2 = 0;

    do {
        cout << "Please enter the first point: ? ";
        cin >> x1 >> y1;
    } while (x1 < 0 || x1 >= canvas_size || y1 < 0 || y1 >= canvas_size);

    do {
        cout << "Please enter the second point: ? ";
        cin >> x2 >> y2;
    } while (x2 < 0 || x2 >= canvas_size || y2 < 0 || y2 >= canvas_size);

    draw_line(x1, y1, x2, y2, canvas);
    print_canvas(canvas);

    return 0;
}
