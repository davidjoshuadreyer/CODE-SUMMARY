#include <iostream>
#include <vector>
using namespace std;

// Variant: each object keeps its own list of values.
class ScoreList {
private:
    vector<int> marks;  // Starts empty
public:
    void add(int mark) { marks.push_back(mark); }
    virtual int total() const {
        int sum = 0;
        for (int mark : marks) {
            sum += mark;
        }
        return sum;
    }
    virtual ~ScoreList() = default;
};

class BonusList : public ScoreList {
private:
    int bonus;
public:
    BonusList(int b = 0) : bonus(b) {}
    int total() const override {
        // Qualify the call so we use the base version.
        return ScoreList::total() + bonus;
    }
};

int main() {
    BonusList a;
    a.add(8);
    a.add(5);
    cout << a.total() << '\n';  // 13

    BonusList b(2);
    b.add(8);
    b.add(5);
    cout << b.total() << '\n';  // 15
}
