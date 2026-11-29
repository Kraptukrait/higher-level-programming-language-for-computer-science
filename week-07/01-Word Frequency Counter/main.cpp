#include <iostream>
#include <string>
using namespace std;

struct word_frequency
{
    string word;
    int frequency;
};

string next_word(string line, int &pos)
{
    string word = "";

    while (pos < line.length() &&
          (line[pos] == ' ' || line[pos] == '.' || line[pos] == ','))
    {
        pos++;
    }

    while (pos < line.length() &&
          line[pos] != ' ' && line[pos] != '.' && line[pos] != ',')
    {
        word += line[pos];
        pos++;
    }

    return word;
}

void count_word(string word, word_frequency frequencies[], int &word_count)
{
    for (int i = 0; i < word_count; i++)
    {
        if (frequencies[i].word == word)
        {
            frequencies[i].frequency++;
            return;
        }
    }

    frequencies[word_count].word = word;
    frequencies[word_count].frequency = 1;

    word_count++;
}

int main()
{
    int line_count = 0, word_count = 0;
    string word = "";
    string line = "";
    string input[5];

    while (line_count < 5)
    {
        cout << "Input line = ? ";
        getline(cin, line);

        if (line == "")
            break;

        input[line_count] = line;
        line_count++;
    }

    word_frequency frequencies[1000];

    for (int k = 0; k < line_count; k++)
    {
        int pos = 0;

        while (true)
        {
            word = next_word(input[k], pos);

            if (word == "")
                break;

            count_word(word, frequencies, word_count);
        }
    }

    for (int k = 0; k < word_count; k++)
    {
        cout << frequencies[k].word << ": "
             << frequencies[k].frequency << endl;
    }

    return 0;
}
