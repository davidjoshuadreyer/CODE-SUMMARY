#include <iostream>
#include <vector>
using namespace std;

class GradeBook {
    vector<int> marks;
public:
    void add(int m) { marks.push_back(m); }
    int total() const {
        int sum = 0;
        for (int m : marks) sum += m;
        return sum;
    }
    double average() const {
        if (marks.empty()) return 0;
        return double(total()) / marks.size();
    }
};

class BonusBook : public GradeBook {
    int bonus;
public:
    BonusBook(int b = 0) : bonus(b) {}
    int adjusted() const { return total() + bonus; }
};

int main() {
    BonusBook b(2);
    b.add(8);
    b.add(5);
    cout << b.total() << ' ' << b.average() << ' ';
    cout << b.adjusted() << '\n';
}
