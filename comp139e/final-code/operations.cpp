#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class Ticket {
    int price;
public:
    Ticket(int p) : price(p) {}
    int cost() const { return price; }
};

int main() {
    vector<Ticket> v;  // Each element is a Ticket object.
    v.push_back(Ticket(12));
    v.push_back(Ticket(20));
    v.insert(v.begin() + 1, Ticket(8));  // [12, 8, 20]
    v[0] = Ticket(15);                  // [15, 8, 20]
    v.pop_back();                       // [15, 8]

    cout << "first " << v.front().cost() << '\n';
    cout << "last " << v.back().cost() << '\n';
    cout << "size " << v.size() << '\n';
    // Capacity counts slots. The exact limits can vary.
    cout << boolalpha << "room for all "
         << (v.size() <= v.capacity()) << '\n';
    cout << "within limit "
         << (v.capacity() <= v.max_size()) << '\n';

    // Get fresh iterators after insertions and removals.
    int total = 0;
    for (auto it = v.begin(); it != v.end(); ++it) {
        total += it->cost();
    }
    cout << "total " << total << '\n';

    try {
        cout << v.at(v.size()).cost();  // Valid indices 0 and 1
    } catch (const out_of_range&) {
        cout << "invalid index\n";
    }
}
