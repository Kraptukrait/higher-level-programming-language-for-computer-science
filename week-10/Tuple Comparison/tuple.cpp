#include "tuple.h"
#include <string>

template <typename T1, typename T2>
int compare(Tuple<T1, T2> p1, Tuple<T1, T2> p2) {
    if (p1.first < p2.first) {
        if (p1.second < p2.second) {
            return -1;
        }
    } else if (p1.first > p2.first) {
        if (p1.second > p2.second) {
            return 1;
        }
    }
    return 0;
}

// Explicit instantiation: specify which data types the function should be generated for.
// main only sees the header file, not the template definition.
// Generate compare for std::string/int and int/int.
template int compare<std::string, int>(
    Tuple<std::string, int>,
    Tuple<std::string, int>
);

template int compare<int, int>(
    Tuple<int, int>,
    Tuple<int, int>
);
