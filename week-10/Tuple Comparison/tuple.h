#pragma once

template <typename T1, typename T2>
struct Tuple {
    T1 first;
    T2 second;
};

template <typename T1, typename T2>
int compare(Tuple<T1, T2> p1, Tuple<T1, T2> p2);
